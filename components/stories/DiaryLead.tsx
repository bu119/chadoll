import Link from "next/link";
import { DiaryPhotos } from "@/components/stories/DiaryPhotos";
import { getMonthLabel } from "@/lib/date";
import type { Diary } from "@/lib/diary";

/** 목록 맨 위 일기. 사진과 함께 글을 모두 펼쳐 두어, 일기장을 열자마자 한 편을 읽게 한다. */
export function DiaryLead({ diary }: { diary: Diary }) {
  return (
    <Link href={`/stories/${diary.slug}`} className="group grid gap-4 md:grid-cols-[8fr_4fr] md:items-end md:gap-10">
      <DiaryPhotos photos={diary.photos} preload />
      <span className="block">
        <span className="block text-[18px] text-shade">
          {getMonthLabel(diary.date)} · {diary.category}
        </span>
        <h2 className="mt-1 text-[30px] font-bold leading-tight tracking-[-0.03em] group-hover:underline-moss md:text-[40px]">
          {diary.title}
        </h2>
        <span className="mt-3 block space-y-3 text-xl leading-[1.8] md:text-[22px]">
          {diary.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </span>
      </span>
    </Link>
  );
}
