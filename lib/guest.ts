import { createHash, createHmac, randomBytes } from "node:crypto";
import type { NeonQueryFunction } from "@neondatabase/serverless";
import { cookies, headers } from "next/headers";
import { getDb } from "@/lib/db";
import { MAX_MESSAGE, MAX_NICKNAME } from "@/lib/guestbook-options";

// 로그인하지 않은 방문자가 남기는 것(방명록, 일기에 남긴 말, 좋아요)이 함께 쓰는 규칙.
// 처음 남길 때 만든 무작위 값을 그 기기의 쿠키에 두고, 저장소에는 해시만 둔다.

export type GuestEntry = { id: number; nickname: string; message: string; /** "2027.01.01 02:46" */ date: string };

/** 지금 보고 있는 기기가 할 수 있는 일. mine 은 이 기기에서 쓴 글, admin 이면 모든 글을 삭제할 수 있다. */
export type GuestRights = { admin: boolean; mine: number[] };

export type GuestInput = { nickname: string; message: string };

/** 화면에 그대로 보여 줄 실패 이유 */
export class GuestError extends Error {}

const COOKIE = "guest";
/** 브라우저가 허락하는 가장 긴 기간 */
const COOKIE_DAYS = 400;

const hash = (value: string) => createHash("sha256").update(value).digest("hex");

/** 이 기기의 해시. 아직 아무것도 남기지 않은 기기면 null. */
export async function getOwnerHash(): Promise<string | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  return token ? hash(token) : null;
}

/** 이 기기의 해시와, 남긴 뒤에 불러 쿠키를 새로 두는 함수 */
export async function getOwner(): Promise<{ owner: string; remember: () => void }> {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value ?? randomBytes(32).toString("hex");
  const remember = () => {
    jar.set(COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: COOKIE_DAYS * 86_400,
    });
  };
  return { owner: hash(token), remember };
}

// 보이지 않는 글자와 글 방향을 뒤집는 글자. 이모지를 잇는 글자(U+200D)는 남긴다.
const HIDDEN = /[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u00ad\u115f\u1160\u200b\u200c\u200e\u200f\u2028-\u202e\u2060-\u2069\u3164\ufeff\uffa0]/g;
/** 눈에 보이는 글자. 이모지를 잇는 글자만 적은 빈 글을 막는다. */
const VISIBLE = /[\p{L}\p{N}\p{P}\p{S}]/u;
const LINK = /https?:|www\.|[a-z0-9-]\.(?:com|net|org|kr|io|me|co|ly|gg|be|xyz|top|shop|site|link|info|biz|app|online|store|club|vip)(?![a-z])/i;

/** 다듬고 확인한다. Server Action 은 아무 값이나 받을 수 있어서 글자인지부터 본다. */
export function clean(input: GuestInput): GuestInput {
  if (typeof input?.nickname !== "string" || typeof input.message !== "string") throw new GuestError("글을 다시 적어 주세요.");
  const nickname = input.nickname.normalize("NFC").replace(HIDDEN, "").replace(/\s+/g, " ").trim();
  const message = input.message
    .normalize("NFC")
    .replace(/\r\n?/g, "\n")
    .replace(HIDDEN, "")
    .replace(/\n\s*\n/g, "\n\n")
    .trim();
  if (!VISIBLE.test(nickname) || [...nickname].length > MAX_NICKNAME) throw new GuestError(`닉네임은 ${MAX_NICKNAME}자까지 적어 주세요.`);
  if (!VISIBLE.test(message) || [...message].length > MAX_MESSAGE) throw new GuestError(`한마디는 ${MAX_MESSAGE}자까지 적어 주세요.`);
  if (LINK.test(nickname) || LINK.test(message)) throw new GuestError("인터넷 주소는 남길 수 없어요. 주소를 빼고 다시 남겨 주세요.");
  return { nickname, message };
}

export function connect(): NeonQueryFunction<false, false> {
  const sql = getDb();
  if (!sql) throw new GuestError("지금은 남길 수 없어요.");
  return sql;
}

/** 접속 주소를 되돌릴 수 없는 값으로 바꾼다. 열쇠를 섞어서 주소를 하나씩 넣어 맞혀 볼 수도 없다. */
export async function getIpHash(): Promise<string> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  return createHmac("sha256", process.env.DATABASE_URL ?? "").update(ip).digest("hex");
}
