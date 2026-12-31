import { cacheLife, cacheTag } from "next/cache";
import { diaryCategories, diaryEntries, type DiaryCategory, type DiaryEntry } from "@/content/diary";
import { getDb } from "@/lib/db";
import { getPhoto, type Photo } from "@/lib/gallery";
import { readStoredPhotos } from "@/lib/photo-store";

export type Diary = {
  slug: string;
  title: string;
  category: DiaryCategory;
  body: string[];
  photos: Photo[];
  /** 일기 날짜 (첫 사진을 찍은 달, "2026-12") */
  date: string;
  /** 올린 일기의 공유 미리보기 사진. 처음 일기는 content/og-images.json 에서 정한다. */
  shareSrc?: string;
};

type Entry = Omit<DiaryEntry, "photos"> & { photos: Photo[]; shareSrc?: string };

/** 저장한 일기를 새로 넣은 것부터 읽는다. 저장소를 연결하기 전에는 content/diary.ts 를 그대로 쓴다. */
async function readEntries(): Promise<Entry[]> {
  const sql = getDb();
  const stored = await readStoredPhotos();
  if (!sql || !stored) return diaryEntries.map((entry) => ({ ...entry, photos: entry.photos.map(getPhoto) }));

  const rows = await sql`select slug, title, category, body, share_src from diaries order by position desc`;
  return rows.map((row) => {
    const category = diaryCategories.find((name) => name === row.category);
    if (!category) throw new Error(`모르는 분류의 일기: ${row.slug}`);
    const photos = stored.filter((item) => item.diarySlug === row.slug).sort((a, b) => a.diaryOrder - b.diaryOrder);
    return {
      slug: row.slug,
      title: row.title,
      category,
      body: row.body,
      photos,
      ...(row.share_src ? { shareSrc: row.share_src } : {}),
    };
  });
}

/** 일기 모두, 새 일기부터. 같은 달은 나중에 넣은 일기가 앞이다. 한 번 읽은 것을 계속 쓰고, 일기가 바뀌면 "diaries" 태그로 새로 읽는다. */
export async function getDiaries(): Promise<Diary[]> {
  "use cache";
  cacheTag("diaries");
  cacheLife("max");

  return (await readEntries())
    .map((entry) => {
      const date = entry.photos[0]?.taken;
      if (!date) throw new Error(`찍은 날이 있는 사진이 없는 일기: ${entry.slug}`);
      return { ...entry, date };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** 일기 한 편. 없으면 undefined. */
export async function getDiary(slug: string): Promise<Diary | undefined> {
  return (await getDiaries()).find((diary) => diary.slug === slug);
}

/** 앞뒤 일기. older 는 바로 전에, newer 는 바로 뒤에 쓴 일기다. 처음과 끝에는 한쪽이 없다. */
export async function getNeighborDiaries(slug: string): Promise<{ older?: Diary; newer?: Diary }> {
  const diaries = await getDiaries();
  const index = diaries.findIndex((diary) => diary.slug === slug);
  if (index === -1) return {};
  return { older: diaries[index + 1], newer: diaries[index - 1] };
}

/** 사진 이름으로 그 사진이 들어간 일기를 찾는 표. 사진을 크게 볼 때 그날의 일기로 이어 준다. */
export async function getDiariesByPhoto(): Promise<Map<string, { slug: string; title: string }>> {
  const diaries = await getDiaries();
  return new Map(
    diaries.flatMap(({ slug, title, photos }) => photos.map((photo) => [photo.id, { slug, title }] as const)),
  );
}
