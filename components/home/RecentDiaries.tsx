import Image from "next/image";
import Link from "next/link";
import { DiaryCard } from "@/components/diaries/DiaryCard";
import { MoreLink } from "@/components/ui/MoreLink";
import { photoShape } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";
import { getMonthLabel } from "@/lib/date";
import { getDiaries } from "@/lib/diary";
import { getThumb } from "@/lib/gallery";

/** 홈 "요즘 차돌이": 가장 새 일기 하나만 사진과 글로 크게 펼치고, 그다음 세 편은 사진과 제목만 둔다. 데스크톱은 옆에, 휴대폰은 아래에 놓는다. */
export async function RecentDiaries() {
  const [latest, ...others] = (await getDiaries()).slice(0, 4);
  if (!latest) return null;

  return (
    <section className="wrap mt-24 md:mt-44">
      <SectionHead title="요즘 차돌이">
        <MoreLink href="/diaries">일기 모두 보기</MoreLink>
      </SectionHead>
      <div className="grid gap-9 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-7 lg:col-span-8">
          <DiaryCard diary={latest} />
        </div>
        <ul className="flex flex-col gap-4 md:col-span-5 md:ml-2 md:gap-6 lg:col-span-4 lg:ml-6">
          {others.map(({ slug, title, date, category, photos }) => {
            const cover = getThumb(photos);
            return (
              <li key={slug}>
                <Link href={`/diaries/${slug}`} className="group grid grid-cols-[104px_1fr] items-center gap-4 lg:grid-cols-[148px_1fr] lg:gap-5">
                  <span className={`relative block aspect-square ${photoShape}`}>
                    <Image
                      src={cover.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 148px, 104px"
                      className={`object-cover transition-transform duration-500 ease-soft motion-safe:group-hover:scale-[1.02] ${
                        cover.focus === "top" ? "object-top" : ""
                      }`}
                    />
                  </span>
                  <div>
                    <p className="text-[18px] text-shade">
                      {getMonthLabel(date)} · {category}
                    </p>
                    <h3 className="text-[22px] font-semibold leading-snug tracking-[-0.02em] group-hover:underline-moss lg:text-2xl">{title}</h3>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
