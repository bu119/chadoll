import Image from "next/image";
import Link from "next/link";
import { DiaryPhotos } from "@/components/stories/DiaryPhotos";
import { photoShape } from "@/components/ui/Photo";
import { getMonthLabel } from "@/lib/date";
import type { Diary } from "@/lib/diary";

/** 홈 "요즘 차돌이"의 일기 카드. lead 는 사진 묶음과 함께 크게, 나머지는 사진 한 장으로 작게 둔다. */
export function DiaryCard({ diary, lead = false }: { diary: Diary; lead?: boolean }) {
  const [cover] = diary.photos;
  return (
    <Link href={`/stories/${diary.slug}`} className="group block">
      {lead ? (
        <DiaryPhotos photos={diary.photos} />
      ) : (
        <span className={`relative block aspect-[4/5] md:aspect-square ${photoShape}`}>
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(min-width: 860px) 25vw, 100vw"
            className={`object-cover transition-opacity duration-200 group-hover:opacity-90 ${
              cover.focus === "top" ? "object-top" : ""
            }`}
          />
        </span>
      )}
      <span className="mt-3.5 block text-[17px] text-shade">
        {getMonthLabel(diary.date)} · {diary.category}
      </span>
      <h3
        className={`font-semibold leading-snug tracking-[-0.02em] group-hover:underline-moss ${
          lead ? "text-[28px] md:text-[32px]" : "text-[22px] md:text-[25px]"
        }`}
      >
        {diary.title}
      </h3>
      <p className="mt-1">{diary.body[0]}</p>
    </Link>
  );
}
