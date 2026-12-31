import Link from "next/link";
import { DiaryPhotos } from "@/components/stories/DiaryPhotos";
import { getMonthLabel } from "@/lib/date";
import type { Diary } from "@/lib/diary";

/** 홈 "요즘 차돌이"의 가장 새 일기. 사진 묶음 아래에 날짜, 제목, 첫 문단을 둔다. */
export function DiaryCard({ diary }: { diary: Diary }) {
  return (
    <Link href={`/stories/${diary.slug}`} className="group block">
      <DiaryPhotos photos={diary.photos} />
      <span className="mt-3.5 block text-[18px] text-shade">
        {getMonthLabel(diary.date)} · {diary.category}
      </span>
      <h3 className="text-[28px] font-semibold leading-snug tracking-[-0.02em] group-hover:underline-moss md:text-[32px]">
        {diary.title}
      </h3>
      <p className="mt-1">{diary.body[0]}</p>
    </Link>
  );
}
