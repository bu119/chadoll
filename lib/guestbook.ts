import { cacheLife, cacheTag } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { formatSeoulTime } from "@/lib/date";
import { getDb } from "@/lib/db";
import {
  clean,
  connect,
  getIpHash,
  getOwner,
  getOwnerHash,
  GuestError,
  type GuestEntry,
  type GuestInput,
  type GuestRights,
} from "@/lib/guest";

/** 10분 동안 쓸 수 있는 글: 한 곳에서 / 모두 합쳐 */
const POSTS_PER_IP = 3;
const POSTS_TOTAL = 30;
/** 한 번에 읽는 글. 이보다 많아지면 나눠 읽도록 바꾼다. */
const MAX_ENTRIES = 1000;

/** 방명록 글, 새 글부터. 글이 바뀌면 "guestbook" 태그로 새로 읽는다. */
export async function getGuestEntries(): Promise<GuestEntry[]> {
  "use cache";
  cacheTag("guestbook");
  cacheLife("max");

  const sql = getDb();
  if (!sql) return [];
  const rows = await sql`select id, nickname, message, created_at from guestbook order by id desc limit ${MAX_ENTRIES}`;
  return rows.map((row) => {
    return { id: Number(row.id), nickname: row.nickname, message: row.message, date: formatSeoulTime(new Date(row.created_at)) };
  });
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

export async function addGuestEntry(input: GuestInput): Promise<void> {
  const sql = connect();
  const { nickname, message } = clean(input);
  const ip = await getIpHash();
  const { owner, remember } = await getOwner();

  // 차례를 세워 세고 넣는다. 한꺼번에 여러 번 보내도 횟수를 넘길 수 없다.
  const results = await sql.transaction([
    sql`select pg_advisory_xact_lock(20140725)`,
    sql`delete from guestbook_attempts where at < now() - interval '1 day'`,
    sql`
      with recent as (
        select count(*) filter (where ip_hash = ${ip}) as mine, count(*) as total
        from guestbook_attempts where kind = 'guestbook' and at > now() - interval '10 minutes'
      ),
      allowed as (
        insert into guestbook_attempts (ip_hash)
        select ${ip} from recent where mine < ${POSTS_PER_IP} and total < ${POSTS_TOTAL}
        returning 1
      )
      insert into guestbook (nickname, message, owner_hash)
      select ${nickname}, ${message}, ${owner} from allowed
      returning id`,
  ]);
  if (results[2].length === 0) throw new GuestError("글이 많이 올라왔어요. 10분 뒤에 다시 남겨 주세요.");

  remember();
}

/** 글을 쓴 기기에서만 고칠 수 있다. 보호자도 남의 글을 고치지는 않는다. */
export async function editGuestEntry(id: number, input: GuestInput): Promise<void> {
  const sql = connect();
  const { nickname, message } = clean(input);
  const owner = await getOwnerHash();
  const rows = Number.isSafeInteger(id) && owner
    ? await sql`
        update guestbook set nickname = ${nickname}, message = ${message}, updated_at = now()
        where id = ${id} and owner_hash = ${owner} returning id`
    : [];
  if (rows.length === 0) throw new GuestError("글을 쓴 기기에서만 고칠 수 있어요.");
}

/** 글을 쓴 기기와 보호자만 삭제할 수 있다. */
export async function deleteGuestEntry(id: number): Promise<void> {
  const sql = connect();
  const owner = await getOwnerHash();
  const admin = await isAdmin();
  const rows = Number.isSafeInteger(id) && (owner || admin)
    ? await sql`delete from guestbook where id = ${id} and (${admin}::boolean or owner_hash = ${owner}) returning id`
    : [];
  if (rows.length === 0) throw new GuestError("글을 쓴 기기에서만 삭제할 수 있어요.");
}
