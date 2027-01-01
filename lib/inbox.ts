import { requireAdmin } from "@/lib/auth";
import { formatSeoulTime } from "@/lib/date";
import { getDb } from "@/lib/db";
import type { GuestEntry } from "@/lib/guest";

/** 방문자가 남긴 글. diary 가 있으면 그 일기에, 없으면 방명록에 남긴 글이다. */
export type InboxEntry = GuestEntry & { diary?: { slug: string; title: string } };

/** 한 번에 읽는 글. 더 오래된 글은 일기와 방명록에서 본다. */
const MAX_ENTRIES = 100;

/** 일기에 남긴 말과 방명록 글을 함께, 새 글부터. 보호자만 읽는다. */
export async function getInbox(): Promise<InboxEntry[]> {
  await requireAdmin();
  const sql = getDb();
  if (!sql) return [];
  const rows = await sql`
    select c.id, c.nickname, c.message, c.created_at, d.slug, d.title
    from diary_comments c join diaries d on d.slug = c.diary_slug
    union all
    select id, nickname, message, created_at, null, null from guestbook
    order by created_at desc, id desc limit ${MAX_ENTRIES}`;
  return rows.map((row) => ({
    id: Number(row.id),
    nickname: row.nickname,
    message: row.message,
    date: formatSeoulTime(new Date(row.created_at)),
    ...(row.slug ? { diary: { slug: row.slug, title: row.title } } : {}),
  }));
}
