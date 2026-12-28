import { diaryEntries, type DiaryCategory } from "@/content/diary";
import { getPhoto, type Photo } from "@/lib/gallery";

export type Diary = {
  slug: string;
  title: string;
  category: DiaryCategory;
  body: string[];
  photos: Photo[];
  /** 일기 날짜 (첫 사진을 찍은 달, "2026-12") */
  date: string;
};

/** 일기 모두, 새 일기부터. 같은 달은 content/diary.ts 에 적은 순서를 지킨다. */
export function getDiaries(): Diary[] {
  return diaryEntries
    .map((entry) => {
      const photos = entry.photos.map(getPhoto);
      const date = photos[0]?.taken;
      if (!date) throw new Error(`찍은 날이 있는 사진이 없는 일기: ${entry.slug}`);
      return { ...entry, photos, date };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** 일기 한 편. 없으면 undefined. */
export function getDiary(slug: string): Diary | undefined {
  return getDiaries().find((diary) => diary.slug === slug);
}

/** 앞뒤 일기. older 는 바로 전에, newer 는 바로 뒤에 쓴 일기다. 처음과 끝에는 한쪽이 없다. */
export function getNeighborDiaries(slug: string): { older?: Diary; newer?: Diary } {
  const diaries = getDiaries();
  const index = diaries.findIndex((diary) => diary.slug === slug);
  if (index === -1) return {};
  return { older: diaries[index + 1], newer: diaries[index - 1] };
}

/** 사진이 들어간 일기. 사진을 크게 볼 때 그날의 일기로 이어 준다. */
export function getDiaryOfPhoto(photoId: string): { slug: string; title: string } | undefined {
  const entry = diaryEntries.find((item) => item.photos.includes(photoId));
  return entry ? { slug: entry.slug, title: entry.title } : undefined;
}
