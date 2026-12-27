import Image from "next/image";
import Link from "next/link";
import { photoShape } from "@/components/ui/Photo";
import { getMonthLabel } from "@/lib/date";
import type { Diary } from "@/lib/diary";

type DiaryCardProps = {
  diary: Diary;
  /** 넓은 카드는 사진을 세 장까지 함께 보여준다. */
  wide?: boolean;
  /** 데스크톱에서 옆에 붙는 작은 카드는 정사각형으로 자른다. */
  square?: boolean;
};

/** 일기 한 편으로 가는 카드: 사진, 날짜와 분류, 제목, 첫 문단 */
export function DiaryCard({ diary, wide = false, square = false }: DiaryCardProps) {
  const photos = diary.photos.slice(0, wide ? 3 : 1);
  const collage = {
    1: "",
    2: "grid-cols-2",
    3: "aspect-[1.12] grid-cols-[2fr_1fr] grid-rows-2 md:aspect-[1.45] md:grid-cols-[1.9fr_1fr]",
  }[photos.length];

  return (
    <Link href={`/stories/${diary.slug}`} className="group block">
      <span className={`mb-3.5 grid gap-2 ${collage}`}>
        {photos.map((photo, i) => (
          <span
            key={photo.id}
            className={`relative block ${photoShape} ${
              photos.length === 3
                ? i === 0
                  ? "row-span-2"
                  : ""
                : photos.length === 2
                  ? "aspect-[3/4]"
                  : `aspect-[4/5] ${square ? "md:aspect-square" : ""}`
            }`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={
                photos.length === 3 && i > 0
                  ? "(min-width: 860px) 28vw, 33vw"
                  : wide
                    ? "(min-width: 860px) 50vw, 66vw"
                    : square
                      ? "(min-width: 860px) 25vw, 100vw"
                      : "(min-width: 860px) 36vw, 100vw"
              }
              className={`object-cover transition-opacity duration-200 group-hover:opacity-90 ${
                photo.focus === "top" ? "object-top" : ""
              }`}
            />
          </span>
        ))}
      </span>
      <span className="block text-[17px] text-shade">
        {getMonthLabel(diary.date)} · {diary.category}
      </span>
      <h3
        className={`font-semibold leading-snug tracking-[-0.02em] group-hover:underline-moss ${
          wide ? "text-[28px] md:text-[32px]" : "text-[22px] md:text-[25px]"
        }`}
      >
        {diary.title}
      </h3>
      <p className="mt-1">{diary.body[0]}</p>
    </Link>
  );
}
