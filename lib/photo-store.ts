import { getDb } from "@/lib/db";
import type { Photo } from "@/lib/gallery";

/** 저장소의 사진. scene 이 없으면 올렸지만 아직 일기에 쓰지 않은 사진이라 화면에 나오지 않는다. */
export type StoredPhoto = Photo & { scene: string; diarySlug?: string; diaryOrder: number };

/** 화면에 쓰는 사진 모두, 찍은 날 오래된 순(같으면 넣은 순). 저장소를 연결하지 않았으면 null. */
export async function readStoredPhotos(): Promise<StoredPhoto[] | null> {
  const sql = getDb();
  if (!sql) return null;

  const rows = await sql`
    select id, src, alt, width, height, focus, taken, scene, diary_slug, diary_order
    from photos where scene is not null
    order by taken nulls last, position`;
  return rows.map((row) => ({
    id: row.id,
    src: row.src,
    alt: row.alt,
    width: row.width,
    height: row.height,
    ...(row.taken ? { taken: String(row.taken).slice(0, 7) } : {}),
    ...(row.focus === "top" ? { focus: "top" as const } : {}),
    scene: row.scene,
    ...(row.diary_slug ? { diarySlug: row.diary_slug } : {}),
    diaryOrder: row.diary_order ?? 0,
  }));
}
