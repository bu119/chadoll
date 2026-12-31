import { createHash, createHmac, randomBytes } from "node:crypto";
import { cacheLife, cacheTag } from "next/cache";
import { cookies, headers } from "next/headers";
import { isAdmin } from "@/lib/auth";
import { getSeoulDate } from "@/lib/date";
import { getDb } from "@/lib/db";
import { MAX_MESSAGE, MAX_NICKNAME } from "@/lib/guestbook-options";

export type GuestEntry = { id: number; nickname: string; message: string; date: string };

/** 지금 보고 있는 기기가 할 수 있는 일. mine 은 이 기기에서 쓴 글, admin 이면 모든 글을 지울 수 있다. */
export type GuestRights = { admin: boolean; mine: number[] };

export type GuestInput = { nickname: string; message: string };

/** 화면에 그대로 보여 줄 실패 이유 */
export class GuestbookError extends Error {}

const COOKIE = "guest";
/** 브라우저가 허락하는 가장 긴 기간 */
const COOKIE_DAYS = 400;
/** 10분 동안 쓸 수 있는 글: 한 곳에서 / 모두 합쳐 */
const POSTS_PER_IP = 3;
const POSTS_TOTAL = 30;
/** 한 번에 읽는 글. 이보다 많아지면 나눠 읽도록 바꾼다. */
const MAX_ENTRIES = 1000;

const hash = (value: string) => createHash("sha256").update(value).digest("hex");

/** 방명록 글, 새 글부터. 글이 바뀌면 "guestbook" 태그로 새로 읽는다. */
export async function getGuestEntries(): Promise<GuestEntry[]> {
  "use cache";
  cacheTag("guestbook");
  cacheLife("max");

  const sql = getDb();
  if (!sql) return [];
  const rows = await sql`select id, nickname, message, created_at from guestbook order by id desc limit ${MAX_ENTRIES}`;
  return rows.map((row) => {
    const { year, month, day } = getSeoulDate(new Date(row.created_at));
    return { id: Number(row.id), nickname: row.nickname, message: row.message, date: `${year}년 ${month}월 ${day}일` };
  });
}

async function getOwnerHash(): Promise<string | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  return token ? hash(token) : null;
}

export async function getGuestRights(): Promise<GuestRights> {
  const owner = await getOwnerHash();
  try {
    const admin = await isAdmin();
    const sql = getDb();
    if (!owner || !sql) return { admin, mine: [] };
    const rows = await sql`select id from guestbook where owner_hash = ${owner}`;
    return { admin, mine: rows.map((row) => Number(row.id)) };
  } catch (error) {
    // 저장소가 잠깐 멈춰도 글은 보이게 하고 버튼만 뺀다.
    console.error(error);
    return { admin: false, mine: [] };
  }
}

// 보이지 않는 글자와 글 방향을 뒤집는 글자. 이모지를 잇는 글자(U+200D)는 남긴다.
const HIDDEN = /[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u00ad\u115f\u1160\u200b\u200c\u200e\u200f\u2028-\u202e\u2060-\u2069\u3164\ufeff\uffa0]/g;
/** 눈에 보이는 글자. 이모지를 잇는 글자만 적은 빈 글을 막는다. */
const VISIBLE = /[\p{L}\p{N}\p{P}\p{S}]/u;
const LINK = /https?:|www\.|[a-z0-9-]\.(?:com|net|org|kr|io|me|co|ly|gg|be|xyz|top|shop|site|link|info|biz|app|online|store|club|vip)(?![a-z])/i;

/** 다듬고 확인한다. Server Action 은 아무 값이나 받을 수 있어서 글자인지부터 본다. */
function clean(input: GuestInput): GuestInput {
  if (typeof input?.nickname !== "string" || typeof input.message !== "string") throw new GuestbookError("글을 다시 적어 주세요.");
  const nickname = input.nickname.normalize("NFC").replace(HIDDEN, "").replace(/\s+/g, " ").trim();
  const message = input.message
    .normalize("NFC")
    .replace(/\r\n?/g, "\n")
    .replace(HIDDEN, "")
    .replace(/\n\s*\n/g, "\n\n")
    .trim();
  if (!VISIBLE.test(nickname) || [...nickname].length > MAX_NICKNAME) throw new GuestbookError(`닉네임은 ${MAX_NICKNAME}자까지 적어 주세요.`);
  if (!VISIBLE.test(message) || [...message].length > MAX_MESSAGE) throw new GuestbookError(`한마디는 ${MAX_MESSAGE}자까지 적어 주세요.`);
  if (LINK.test(nickname) || LINK.test(message)) throw new GuestbookError("인터넷 주소는 남길 수 없어요. 주소를 빼고 다시 남겨 주세요.");
  return { nickname, message };
}

function connect() {
  const sql = getDb();
  if (!sql) throw new GuestbookError("지금은 글을 남길 수 없어요.");
  return sql;
}

/** 접속 주소를 되돌릴 수 없는 값으로 바꾼다. 열쇠를 섞어서 주소를 하나씩 넣어 맞혀 볼 수도 없다. */
async function getIpHash(): Promise<string> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  return createHmac("sha256", process.env.DATABASE_URL ?? "").update(ip).digest("hex");
}

export async function addGuestEntry(input: GuestInput): Promise<void> {
  const sql = connect();
  const { nickname, message } = clean(input);
  const ip = await getIpHash();
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value ?? randomBytes(32).toString("hex");

  // 차례를 세워 세고 넣는다. 한꺼번에 여러 번 보내도 횟수를 넘길 수 없다.
  const results = await sql.transaction([
    sql`select pg_advisory_xact_lock(20140725)`,
    sql`delete from guestbook_attempts where at < now() - interval '1 day'`,
    sql`
      with recent as (
        select count(*) filter (where ip_hash = ${ip}) as mine, count(*) as total
        from guestbook_attempts where at > now() - interval '10 minutes'
      ),
      allowed as (
        insert into guestbook_attempts (ip_hash)
        select ${ip} from recent where mine < ${POSTS_PER_IP} and total < ${POSTS_TOTAL}
        returning 1
      )
      insert into guestbook (nickname, message, owner_hash)
      select ${nickname}, ${message}, ${hash(token)} from allowed
      returning id`,
  ]);
  if (results[2].length === 0) throw new GuestbookError("글이 많이 올라왔어요. 10분 뒤에 다시 남겨 주세요.");

  jar.set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_DAYS * 86_400,
  });
}

/** 글을 쓴 기기에서만 고칠 수 있다. 누나도 남의 글을 고치지는 않는다. */
export async function editGuestEntry(id: number, input: GuestInput): Promise<void> {
  const sql = connect();
  const { nickname, message } = clean(input);
  const owner = await getOwnerHash();
  const rows = Number.isSafeInteger(id) && owner
    ? await sql`
        update guestbook set nickname = ${nickname}, message = ${message}, updated_at = now()
        where id = ${id} and owner_hash = ${owner} returning id`
    : [];
  if (rows.length === 0) throw new GuestbookError("글을 쓴 기기에서만 고칠 수 있어요.");
}

/** 글을 쓴 기기와 누나만 지울 수 있다. */
export async function deleteGuestEntry(id: number): Promise<void> {
  const sql = connect();
  const owner = await getOwnerHash();
  const admin = await isAdmin();
  const rows = Number.isSafeInteger(id) && (owner || admin)
    ? await sql`delete from guestbook where id = ${id} and (${admin}::boolean or owner_hash = ${owner}) returning id`
    : [];
  if (rows.length === 0) throw new GuestbookError("글을 쓴 기기에서만 지울 수 있어요.");
}
