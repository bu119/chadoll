import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PhotoButton, PhotoViewer } from "@/components/photos/PhotoViewer";
import { AdminButtons } from "@/components/diaries/AdminButtons";
import { BackToList } from "@/components/diaries/BackToList";
import { DiaryComments } from "@/components/diaries/DiaryComments";
import { ShareButton } from "@/components/diaries/ShareButton";
import { LikeButton } from "@/components/likes/LikeButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { photoShape } from "@/components/ui/Photo";
import { getComments } from "@/lib/comments";
import { getAgeLabel, getMonthLabel } from "@/lib/date";
import { getDiaries, getDiary, getNeighborDiaries, type Diary } from "@/lib/diary";
import { getDiaryShareImage, getThumb, isFilePhoto, isWide } from "@/lib/gallery";
import { pageMetadata } from "@/lib/metadata";
import { getInstagramFor } from "@/lib/site";
import { getDiaryData } from "@/lib/structured-data";

// 올린 일기·새 나이처럼 빌드 때 없던 주소는 첫 방문 때 화면을 다 만든 뒤 보여준다.
export const instant = false;

export async function generateStaticParams() {
  // Next 는 첫 주소를 본보기로 삼아 그때 읽은 글을 배포에 함께 담아 둔다. 그래서 말이 새로 달린 뒤 첫 방문에 옛 모습이 한 번 나올 수 있다.
  // 사람들이 가장 많이 보는 새 일기가 본보기가 되지 않게, 가장 오래된 일기를 앞에 둔다.
  return (await getDiaries()).toReversed().map((diary) => ({ slug: diary.slug }));
}

export async function generateMetadata({ params }: PageProps<"/diaries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const diary = await getDiary(slug);
  if (!diary) return {};
  return pageMetadata({
    title: diary.title,
    description: diary.body.join(" "),
    path: `/diaries/${slug}`,
    image: getDiaryShareImage(slug, diary.shareSrc ? { src: diary.shareSrc, alt: diary.photos[0].alt } : undefined),
  });
}

function NeighborLink({ diary, label }: { diary: Diary; label: string }) {
  const cover = getThumb(diary.photos);
  return (
    <Link
      href={`/diaries/${diary.slug}`}
      className="group grid grid-cols-[96px_1fr] items-center gap-4 border-t border-apricot py-4 md:grid-cols-[150px_1fr] md:pt-6"
    >
      <span className={`relative block aspect-square ${photoShape}`}>
        <Image src={cover.src} alt="" fill sizes="150px" className="object-cover" />
      </span>
      <span>
        <span className="block text-[18px] text-shade">
          {label} · {getMonthLabel(diary.date)}
        </span>
        <span className="block text-[22px] font-semibold leading-snug tracking-[-0.02em] group-hover:underline-moss md:text-[25px]">
          {diary.title}
        </span>
      </span>
    </Link>
  );
}

export default async function DiaryPage({ params }: PageProps<"/diaries/[slug]">) {
  const { slug } = await params;
  const diary = await getDiary(slug);
  if (!diary) notFound();

  const [cover, ...others] = diary.photos;
  const tall = others.filter((photo) => !isWide(photo));
  const { older, newer } = await getNeighborDiaries(slug);
  const comments = await getComments(slug);
  const instagram = getInstagramFor(diary.category);

  return (
    <PhotoViewer photos={diary.photos.map((photo) => ({ ...photo, set: diary.title }))}>
      <JsonLd data={getDiaryData(diary)} />
      <div className="wrap flex items-center justify-between pt-2 md:pt-6">
        <BackToList />
        <AdminButtons
          slug={slug}
          title={diary.title}
          date={getMonthLabel(diary.date)}
          cover={getThumb(diary.photos).src}
          photoCount={diary.photos.length}
          canDeletePhotos={!isFilePhoto(cover)}
        />
      </div>
      {/* 휴대폰: 제목, 첫 사진, 글, 나머지 사진, 버튼. 사진이 많아도 글을 먼저 읽게 한다. 데스크톱: 왼쪽에 제목과 글이 따라 내려오고 오른쪽에 사진. */}
      <article className="wrap grid gap-6 pt-2 md:grid-cols-[5fr_7fr] md:gap-[72px] md:pt-5">
        <div className="max-md:contents md:sticky md:top-12 md:self-start">
          <div className="max-md:order-1 md:mb-7">
            <p className="text-[18px] text-shade">
              {getMonthLabel(diary.date)} · {diary.category} · {getAgeLabel(diary.date)}
            </p>
            <h1 className="mt-1.5 text-[clamp(2.25rem,4.3vw,3.75rem)] font-bold leading-tight tracking-[-0.03em]">
              {diary.title}
            </h1>
          </div>
          <div className="max-w-[23em] space-y-4 text-xl leading-[1.85] max-md:order-3 md:text-[22px]">
            {diary.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="max-md:order-5">
            <div className="flex flex-wrap gap-2.5 md:mt-7 md:max-w-[23rem]">
              {/* 다 읽고 나서 가장 먼저 누르게 맨 위 한 줄을 다 쓴다. */}
              <div className="w-full">
                <LikeButton kind="diary" id={slug} tone="light" />
              </div>
              <ShareButton title={diary.title} />
              {instagram ? (
                <a
                  href={instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-line flex-1 px-2.5"
                >
                  {instagram.label} 보기<span className="sr-only"> (새 탭에서 열림)</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
        <div className="grid content-start gap-3.5 max-md:contents">
          <PhotoButton
            photo={cover}
            preload
            sizes="(min-width: 860px) 54vw, 100vw"
            className={`${isWide(cover) ? "aspect-(--ratio)" : "aspect-[3/4]"} max-md:order-2`}
          />
          {others.length > 0 ? (
            <div className="grid grid-flow-dense grid-cols-2 gap-2 max-md:order-4 md:gap-3.5">
              {others.map((photo) => {
                // 가로 사진과, 홀수로 남는 마지막 세로 사진은 한 줄을 다 쓴다.
                const wide = isWide(photo) || (tall.length % 2 === 1 && photo === tall.at(-1));
                return (
                  <PhotoButton
                    key={photo.id}
                    photo={photo}
                    sizes={wide ? "(min-width: 860px) 54vw, 100vw" : "(min-width: 860px) 27vw, 50vw"}
                    className={`${isWide(photo) ? "aspect-(--ratio)" : "aspect-[3/4]"} ${wide ? "col-span-2" : ""}`}
                  />
                );
              })}
            </div>
          ) : null}
        </div>
      </article>

      <DiaryComments slug={slug} comments={comments} />

      <nav aria-label="다른 일기" className="wrap mt-20 grid md:mt-28 md:grid-cols-2 md:gap-6">
        {older ? <NeighborLink diary={older} label="이전 일기" /> : null}
        {newer ? <NeighborLink diary={newer} label="다음 일기" /> : null}
      </nav>
    </PhotoViewer>
  );
}
