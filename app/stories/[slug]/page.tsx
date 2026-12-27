import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PhotoButton, PhotoViewer } from "@/components/moments/PhotoViewer";
import { ShareButton } from "@/components/stories/ShareButton";
import { MoreLink } from "@/components/ui/MoreLink";
import { photoShape } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";
import { getAgeLabel, getMonthLabel, getTakenDate } from "@/lib/date";
import { getDiaries, getDiary, getNeighborDiaries, type Diary } from "@/lib/diary";
import { ageHref, getDiaryShareImage, getMomentsByAge } from "@/lib/gallery";
import { pageMetadata } from "@/lib/metadata";
import { getInstagramFor } from "@/lib/site";

export function generateStaticParams() {
  return getDiaries().map((diary) => ({ slug: diary.slug }));
}

export async function generateMetadata({ params }: PageProps<"/stories/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const diary = getDiary(slug);
  if (!diary) return {};
  return pageMetadata({
    title: diary.title,
    description: diary.body.join(" "),
    path: `/stories/${slug}`,
    image: getDiaryShareImage(slug),
  });
}

/** 사진 수에 따라 한 줄을 다 쓰는 사진: 첫 사진과, 넉 장처럼 끝에 한 장이 남을 때 마지막 사진 */
function spansRow(index: number, count: number): boolean {
  if (count === 2) return false;
  return index === 0 || (count % 2 === 0 && index === count - 1);
}

function NeighborLink({ diary, label }: { diary: Diary; label: string }) {
  const [cover] = diary.photos;
  return (
    <Link
      href={`/stories/${diary.slug}`}
      className="group grid grid-cols-[96px_1fr] items-center gap-4 border-t border-apricot py-4 md:grid-cols-[150px_1fr] md:pt-6"
    >
      <span className={`relative block aspect-square ${photoShape}`}>
        <Image src={cover.src} alt="" fill sizes="150px" className="object-cover" />
      </span>
      <span>
        <span className="block text-[17px] text-shade">
          {label} · {getMonthLabel(diary.date)}
        </span>
        <span className="block text-[22px] font-semibold leading-snug tracking-[-0.02em] group-hover:underline-moss md:text-[25px]">
          {diary.title}
        </span>
      </span>
    </Link>
  );
}

export default async function StoryPage({ params }: PageProps<"/stories/[slug]">) {
  const { slug } = await params;
  const diary = getDiary(slug);
  if (!diary) notFound();

  const { older, newer } = getNeighborDiaries(slug);
  const instagram = getInstagramFor(diary.category);
  const ageGroup = getMomentsByAge(getTakenDate(diary.date).age);
  const inDiary = new Set(diary.photos.map((photo) => photo.id));
  const near = ageGroup?.photos.filter((photo) => !inDiary.has(photo.id)).slice(0, 4) ?? [];

  return (
    // 크게 보기 창은 한 페이지에 하나만 둔다(주소의 ?photo= 를 창 하나가 맡는다). 묶음이 달라 일기 사진과 무렵 사진은 따로 넘어간다.
    <PhotoViewer
      photos={[
        ...diary.photos.map((photo) => ({ ...photo, set: diary.title })),
        ...near.map((photo) => ({ ...photo, set: `${ageGroup?.title} 무렵` })),
      ]}
    >
      {/* 휴대폰: 제목, 사진, 글. 데스크톱: 왼쪽에 제목과 글이 따라 내려오고 오른쪽에 사진. */}
      <article className="wrap grid gap-6 pt-6 md:grid-cols-[5fr_7fr] md:gap-[72px] md:pt-11">
        <div className="max-md:contents md:sticky md:top-12 md:self-start">
          <div className="max-md:order-1 md:mb-7">
            <p className="text-[17px] text-shade">
              {getMonthLabel(diary.date)} · {diary.category} · {getAgeLabel(diary.date)}
            </p>
            <h1 className="mt-1.5 text-[clamp(2.25rem,4.3vw,3.75rem)] font-bold leading-tight tracking-[-0.03em]">
              {diary.title}
            </h1>
          </div>
          <div className="max-md:order-3">
            <div className="max-w-[23em] space-y-4 text-xl leading-[1.85] md:text-[22px]">
              {diary.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <ShareButton title={diary.title} />
              {instagram ? (
                <a
                  href={instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`차돌이 ${instagram.label} (새 탭에서 열림)`}
                  className="btn-line max-md:flex-1 max-md:px-2.5"
                >
                  {instagram.label} 보기
                </a>
              ) : null}
            </div>
          </div>
        </div>
          <div className="grid grid-cols-2 content-start gap-2 max-md:order-2 md:gap-3.5">
            {diary.photos.map((photo, i) => (
              <PhotoButton
                key={photo.id}
                photo={photo}
                preload={i === 0}
                sizes={spansRow(i, diary.photos.length) ? "(min-width: 860px) 54vw, 100vw" : "(min-width: 860px) 27vw, 50vw"}
                className={`aspect-[3/4] ${spansRow(i, diary.photos.length) ? "col-span-2" : ""}`}
              />
            ))}
          </div>
      </article>

      {ageGroup && near.length > 0 ? (
        <section className="wrap mt-24 md:mt-44">
          <SectionHead title={`${ageGroup.title} 무렵의 차돌이`}>
            <MoreLink href={ageHref(ageGroup)}>{`${ageGroup.title} 사진 ${ageGroup.photos.length}장 보기`}</MoreLink>
          </SectionHead>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3.5">
              {near.map((photo) => (
                <PhotoButton
                  key={photo.id}
                  photo={photo}
                  sizes="(min-width: 860px) 25vw, 50vw"
                  className="aspect-[3/4]"
                />
              ))}
            </div>
        </section>
      ) : null}

      <nav aria-label="다른 일기" className="wrap mt-20 grid md:mt-32 md:grid-cols-2 md:gap-6">
        {older ? <NeighborLink diary={older} label="이전 일기" /> : null}
        {newer ? <NeighborLink diary={newer} label="다음 일기" /> : null}
      </nav>
    </PhotoViewer>
  );
}
