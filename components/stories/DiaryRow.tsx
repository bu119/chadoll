import Image from "next/image";
import Link from "next/link";
import { photoShape } from "@/components/ui/Photo";
import { getTakenDate } from "@/lib/date";
import type { Diary } from "@/lib/diary";

/** 목록의 일기 한 줄. 글이 먼저 읽히게 사진은 작게 둔다. 해는 위 제목에 있어 달만 적는다. */
export function DiaryRow({ diary }: { diary: Diary }) {
  const [cover] = diary.photos;
  return (
    <Link
      href={`/stories/${diary.slug}`}
      className="group grid grid-cols-[1fr_104px] gap-4 border-t border-apricot py-5 md:grid-cols-[1fr_180px] md:gap-10 md:py-7"
    >
      <span className="block">
        <span className="block text-[17px] text-shade">
          {getTakenDate(diary.date).month}월 · {diary.category}
          {diary.photos.length > 1 ? ` · 사진 ${diary.photos.length}장` : ""}
        </span>
        <h3 className="mt-0.5 text-[22px] font-semibold leading-snug tracking-[-0.02em] group-hover:underline-moss md:text-[28px]">
          {diary.title}
        </h3>
        <p className="mt-1.5 max-w-[34em] md:mt-2.5 md:text-xl">{diary.body[0]}</p>
      </span>
      <span className={`relative block aspect-square self-start ${photoShape}`}>
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes="(min-width: 860px) 180px, 104px"
          className={`object-cover transition-opacity duration-200 group-hover:opacity-90 ${
            cover.focus === "top" ? "object-top" : ""
          }`}
        />
      </span>
    </Link>
  );
}
