import { PhotoButton, PhotoViewer } from "@/components/moments/PhotoViewer";
import { MoreLink } from "@/components/ui/MoreLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getFeaturedPhotos } from "@/lib/gallery";

/**
 * 첫 화면의 사진 펼침면: 큰 사진 하나와 그 옆 두 장, 아래로 넉 장.
 * 옆의 두 장은 큰 사진(4:5)의 높이를 반씩 나눠 갖는다.
 * 휴대폰은 큰 사진 하나 뒤에 두 장씩.
 * honey 바탕이라 사진 불러오기 전 바탕은 apricot(--photo-bg)으로 바꿔 사진 칸이 바탕에 묻히지 않게 한다.
 */
const places = [
  "col-span-2 aspect-[4/5] md:col-span-7 md:row-span-2",
  "aspect-square md:col-span-5 md:aspect-auto md:h-full",
  "aspect-square md:col-span-5 md:aspect-auto md:h-full",
  "aspect-[3/4] md:col-span-3",
  "aspect-[3/4] md:col-span-3 md:mt-12",
  "aspect-[3/4] md:col-span-3",
  "aspect-[3/4] md:col-span-3 md:mt-12",
];

const sizes = [
  "(min-width: 768px) 55vw, 100vw",
  "(min-width: 768px) 40vw, 50vw",
  "(min-width: 768px) 40vw, 50vw",
];

export function FeaturedMoments() {
  const photos = getFeaturedPhotos();

  return (
    <section
      id="moments"
      aria-labelledby="moments-title"
      className="scroll-mt-20 bg-honey px-5 py-section sm:px-8 md:py-section-lg [--photo-bg:var(--color-apricot)]"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel no={2} className="mb-5">
            MOMENTS
          </SectionLabel>
          <h2 id="moments-title" className="break-keep text-3xl font-bold leading-tight tracking-[-0.02em] text-ink sm:text-4xl">
            차돌이의 하루하루
          </h2>
          <p className="mt-3 max-w-2xl break-keep text-shade">사진을 누르면 크게 볼 수 있어요.</p>
        </Reveal>
        <Reveal order={1} className="mt-10 sm:mt-14">
          <PhotoViewer photos={photos}>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-12 md:gap-6">
              {photos.map((photo, i) => (
                <PhotoButton
                  key={photo.src}
                  photo={photo}
                  sizes={sizes[i] ?? "(min-width: 768px) 25vw, 50vw"}
                  className={places[i] ?? "aspect-square md:col-span-3"}
                />
              ))}
            </div>
          </PhotoViewer>
        </Reveal>
        <MoreLink href="/moments" className="mt-10 md:mt-16">
          사진 전체 보기
        </MoreLink>
      </div>
    </section>
  );
}
