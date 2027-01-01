import Image from "next/image";
import Link from "next/link";
import { photoShape } from "@/components/ui/Photo";
import { getMonthLabel, getTakenDate } from "@/lib/date";
import type { Diary } from "@/lib/diary";
import { getThumb } from "@/lib/gallery";

/** 목록의 일기 한 줄. 글이 먼저 읽히게 사진은 작게 두고, 사진 윗선은 제목 글자 윗선에 맞춘다. 목록에서는 해가 위 제목에 있어 달만 적는다.
 * home 은 홈 "요즘 차돌이"의 옆자리에 맞춘 작은 모습이고, 위에 해 제목이 없어 해까지 적는다. */
export function DiaryRow({ diary, home = false }: { diary: Diary; home?: boolean }) {
  const cover = getThumb(diary.photos);
  return (
    <Link
      href={`/diaries/${diary.slug}`}
      className={`group grid grid-cols-[1fr_104px] gap-x-4 gap-y-0.5 border-t border-apricot py-5 ${
        home ? "" : "md:grid-cols-[1fr_180px] md:gap-x-10 md:py-7"
      }`}
    >
      <span className="col-span-2 block text-[18px] text-shade">
        {home ? getMonthLabel(diary.date) : `${getTakenDate(diary.date).month}월`} · {diary.category}
        {!home && diary.photos.length > 1 ? ` · 사진 ${diary.photos.length}장` : ""}
      </span>
      <span className="block">
        <h3 className={`text-[22px] font-semibold leading-snug tracking-[-0.02em] group-hover:underline-moss ${home ? "" : "md:text-[28px]"}`}>
          {diary.title}
        </h3>
        <p className={`mt-1.5 max-w-[34em] ${home ? "" : "md:mt-2.5 md:text-xl"}`}>{diary.body[0]}</p>
      </span>
      <span className={`relative mt-1.5 block aspect-square self-start ${home ? "" : "md:mt-2"} ${photoShape}`}>
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes={home ? "104px" : "(min-width: 860px) 180px, 104px"}
          className={`object-cover transition-opacity duration-200 group-hover:opacity-90 ${
            cover.focus === "top" ? "object-top" : ""
          }`}
        />
      </span>
    </Link>
  );
}
