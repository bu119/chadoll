import { cacheLife, cacheTag } from "next/cache";
import { getDb } from "@/lib/db";
import { connect, getIpHash, getOwner, getOwnerHash, GuestError } from "@/lib/guest";
import type { LikeKind, Reactions } from "@/lib/likes-options";

/** 10분 동안 누를 수 있는 좋아요: 한 곳에서 / 모두 합쳐. 사진을 넘기며 여러 장 누를 수 있게 넉넉히 둔다. */
const LIKES_PER_IP = 100;
const LIKES_TOTAL = 1000;

/** 좋아요 수. 일기는 "diary:주소", 사진은 "photo:이름" 으로 찾고, 하나도 없으면 빠져 있다. */
async function getCounts(): Promise<Record<string, number>> {
  "use cache";
  cacheTag("likes");
  cacheLife("max");

  const sql = getDb();
  if (!sql) return {};
  const rows = await sql`
    select 'diary:' || diary_slug as key, count(*)::int as count from diary_likes group by diary_slug
    union all
    select 'photo:' || photo_id, count(*)::int from photo_likes group by photo_id`;
  return Object.fromEntries(rows.map((row) => [row.key, row.count]));
}

/** 좋아요 수와, 이 기기에서 누른 것·쓴 글. 미리 만들어 둔 화면에 브라우저가 나중에 채운다. */
export async function getReactions(): Promise<Reactions> {
  const counts = await getCounts();
  const owner = await getOwnerHash();
  const sql = getDb();
  if (!owner || !sql) return { counts, liked: [], comments: [] };
  const [liked, comments] = await sql.transaction([
    sql`
      select 'diary:' || diary_slug as key from diary_likes where owner_hash = ${owner}
      union all
      select 'photo:' || photo_id from photo_likes where owner_hash = ${owner}`,
    sql`select id from diary_comments where owner_hash = ${owner}`,
  ]);
  return { counts, liked: liked.map((row) => row.key), comments: comments.map((row) => Number(row.id)) };
}

/** 좋아요를 누르거나 취소한다. 한 기기에서 하나씩이라 여러 번 보내도 한 번만 센다. 바뀐 것이 있을 때만 true. */
export async function setLike(kind: LikeKind, id: string, on: boolean): Promise<boolean> {
  const sql = connect();
  const target = id;
  const diary = kind === "diary";

  if (!on) {
    const owner = await getOwnerHash();
    if (!owner) return false;
    const removed = diary
      ? await sql`delete from diary_likes where diary_slug = ${target} and owner_hash = ${owner} returning 1`
      : await sql`delete from photo_likes where photo_id = ${target} and owner_hash = ${owner} returning 1`;
    return removed.length > 0;
  }

  const ip = await getIpHash();
  const { owner, remember } = await getOwner();
  const allowed = sql`
    insert into guestbook_attempts (ip_hash, kind)
    select ${ip}, 'like'
    from (
      select count(*) filter (where ip_hash = ${ip}) as mine, count(*) as total
      from guestbook_attempts where kind = 'like' and at > now() - interval '10 minutes'
    ) as recent
    where mine < ${LIKES_PER_IP} and total < ${LIKES_TOTAL}
    returning 1`;
  const results = await sql.transaction([
    sql`select pg_advisory_xact_lock(20140726)`,
    sql`delete from guestbook_attempts where at < now() - interval '1 day'`,
    diary
      ? sql`
          with allowed as (${allowed})
          insert into diary_likes (diary_slug, owner_hash)
          select slug, ${owner} from diaries, allowed where slug = ${target}
          on conflict do nothing returning 1`
      : sql`
          with allowed as (${allowed})
          insert into photo_likes (photo_id, owner_hash)
          select id, ${owner} from photos, allowed where id = ${target} and scene is not null
          on conflict do nothing returning 1`,
    diary
      ? sql`select 1 from diary_likes where diary_slug = ${target} and owner_hash = ${owner}`
      : sql`select 1 from photo_likes where photo_id = ${target} and owner_hash = ${owner}`,
    diary
      ? sql`select 1 from diaries where slug = ${target}`
      : sql`select 1 from photos where id = ${target} and scene is not null`,
  ]);
  if (results[4].length === 0) throw new GuestError(diary ? "삭제된 일기예요" : "삭제된 사진이에요");
  if (results[3].length === 0) throw new GuestError("잠시 뒤에 눌러 주세요");
  remember();
  return results[2].length > 0;
}
