import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { getDb } from "@/lib/db";
import { ADMIN_MARK } from "@/lib/upload-options";

// 보호자 로그인. 비밀번호는 Vercel 환경 변수 ADMIN_PASSWORD 에 두고, 로그인한 기기는 sessions 표에 남긴다.

const COOKIE = "nuna-key";
const DAYS = 30;
const MIN_PASSWORD = 8;
/** 15분 동안 해 볼 수 있는 횟수: 한 곳에서 / 모두 합쳐 */
const TRIES_PER_IP = 5;
const TRIES_TOTAL = 200;

const hash = (value: string) => createHash("sha256").update(value).digest("hex");

function getPassword(): string | null {
  const value = process.env.ADMIN_PASSWORD;
  return value && value.length >= MIN_PASSWORD ? value : null;
}

/** 로그인을 쓸 수 있는 상태인지(저장소와 비밀번호가 있는지) */
export function isLoginReady(): boolean {
  return Boolean(getPassword() && getDb());
}

export async function isAdmin(): Promise<boolean> {
  const token = (await cookies()).get(COOKIE)?.value;
  const sql = getDb();
  const password = getPassword();
  if (!token || !sql || !password) return false;
  // 비밀번호를 바꾸면 해시가 달라져 전에 로그인한 기기가 모두 풀린다.
  const rows = await sql`select 1 from sessions where token_hash = ${hash(token + password)} and expires_at > now()`;
  return rows.length > 0;
}

export class LoginError extends Error {}

/** 저장·올리기를 하는 모든 Server Action 맨 앞에서 부른다. */
export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) throw new LoginError("로그인이 필요해요.");
}

export async function logIn(input: string): Promise<"ok" | "wrong" | "wait"> {
  const sql = getDb();
  const password = getPassword();
  if (!sql || !password) return "wrong";

  const forwarded = (await headers()).get("x-forwarded-for");
  const ip = hash(forwarded?.split(",")[0].trim() ?? "unknown");
  // 차례를 세워 세고, 허용한 시도만 적는다. 막힌 시도는 횟수에 넣지 않아 한 곳에서 전체 횟수를 다 쓸 수 없다.
  const [, , allowed] = await sql.transaction([
    sql`select pg_advisory_xact_lock(20140401)`,
    sql`delete from login_attempts where at < now() - interval '1 day'`,
    sql`
      with recent as (
        select count(*) filter (where ip_hash = ${ip}) as mine, count(*) as total
        from login_attempts where at > now() - interval '15 minutes'
      )
      insert into login_attempts (ip_hash)
      select ${ip} from recent where mine < ${TRIES_PER_IP} and total < ${TRIES_TOTAL}
      returning 1`,
  ]);
  if (allowed.length === 0) return "wait";

  if (!timingSafeEqual(Buffer.from(hash(input)), Buffer.from(hash(password)))) return "wrong";

  const token = randomBytes(32).toString("hex");
  await sql`delete from login_attempts where ip_hash = ${ip}`;
  await sql`delete from sessions where expires_at < now()`;
  await sql`
    insert into sessions (token_hash, expires_at)
    values (${hash(token + password)}, now() + make_interval(days => ${DAYS}))`;
  const store = await cookies();
  const options = {
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: DAYS * 86_400,
  };
  store.set(COOKIE, token, { ...options, httpOnly: true });
  store.set(ADMIN_MARK, "1", options);
  return "ok";
}

/** 이 기기에서만 로그아웃한다. 저장소에서 지우지 못해도 기기의 열쇠는 없앤다. */
export async function logOut(): Promise<void> {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  store.delete(COOKIE);
  store.delete(ADMIN_MARK);
  const sql = getDb();
  const password = getPassword();
  if (!token || !sql || !password) return;
  try {
    await sql`delete from sessions where token_hash = ${hash(token + password)}`;
  } catch (error) {
    console.error(error);
  }
}
