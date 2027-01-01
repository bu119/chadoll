import { cacheLife, cacheTag } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { formatSeoulTime } from "@/lib/date";
import { getDb } from "@/lib/db";
import { clean, connect, getIpHash, getOwner, getOwnerHash, GuestError, type GuestEntry, type GuestInput } from "@/lib/guest";

// 일기에 남긴 말. 쓰는 규칙은 방명록과 같고(lib/guest.ts), 일기마다 따로 모은다.

/** 10분 동안 남길 수 있는 말: 한 곳에서 / 모두 합쳐. 일기 여러 편에 남길 수 있어 방명록보다 넉넉하다. */
const COMMENTS_PER_IP = 10;
const COMMENTS_TOTAL = 60;

/** 일기 한 편의 말만 새로 읽게 하는 태그. "comments" 는 모든 일기에 함께 붙는다. */
export const commentsTag = (slug: string) => `comments-${slug}`;

/** 일기 한 편에 남긴 말, 새 글부터 */
export async function getComments(slug: string): Promise<GuestEntry[]> {
  "use cache";
  cacheTag("comments", commentsTag(slug));
  cacheLife("max");

  const sql = getDb();
  if (!sql) return [];
  const rows = await sql`
    select id, nickname, message, created_at from diary_comments where diary_slug = ${slug} order by id desc limit 1000`;
  return rows.map((row) => {
    return { id: Number(row.id), nickname: row.nickname, message: row.message, date: formatSeoulTime(new Date(row.created_at)) };
  });
}

export async function addComment(slug: string, input: GuestInput): Promise<string> {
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
        from guestbook_attempts where kind = 'comment' and at > now() - interval '10 minutes'
      ),
      allowed as (
        insert into guestbook_attempts (ip_hash, kind)
        select ${ip}, 'comment' from recent where mine < ${COMMENTS_PER_IP} and total < ${COMMENTS_TOTAL}
        returning 1
      )
      insert into diary_comments (diary_slug, nickname, message, owner_hash)
      select diaries.slug, ${nickname}, ${message}, ${owner} from diaries, allowed where diaries.slug = ${String(slug)}
      returning id`,
    sql`select slug from diaries where slug = ${String(slug)}`,
  ]);
  if (results[3].length === 0) throw new GuestError("삭제된 일기라 남길 수 없어요.");
  if (results[2].length === 0) throw new GuestError("글이 많이 올라왔어요. 10분 뒤에 다시 남겨 주세요.");
  remember();
  return results[3][0].slug;
}

/** 고친 글이 있는 일기의 주소를 돌려준다. 글을 쓴 기기에서만 고칠 수 있다. 보호자도 남의 글을 고치지는 않는다. */
export async function editComment(id: number, input: GuestInput): Promise<string> {
  const sql = connect();
  const { nickname, message } = clean(input);
  const owner = await getOwnerHash();
  const rows = Number.isSafeInteger(id) && owner
    ? await sql`
        update diary_comments set nickname = ${nickname}, message = ${message}, updated_at = now()
        where id = ${id} and owner_hash = ${owner} returning diary_slug`
    : [];
  if (rows.length === 0) throw new GuestError("글을 쓴 기기에서만 고칠 수 있어요.");
  return rows[0].diary_slug;
}

/** 삭제한 글이 있던 일기의 주소를 돌려준다. 글을 쓴 기기와 보호자만 삭제할 수 있다. */
export async function deleteComment(id: number): Promise<string> {
  const sql = connect();
  const owner = await getOwnerHash();
  const admin = await isAdmin();
  const rows = Number.isSafeInteger(id) && (owner || admin)
    ? await sql`delete from diary_comments where id = ${id} and (${admin}::boolean or owner_hash = ${owner}) returning diary_slug`
    : [];
  if (rows.length === 0) throw new GuestError("글을 쓴 기기에서만 삭제할 수 있어요.");
  return rows[0].diary_slug;
}
