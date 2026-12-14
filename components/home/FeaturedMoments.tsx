import { PhotoButton, PhotoViewer } from "@/components/moments/PhotoViewer";
import { Chip } from "@/components/ui/Chip";
import { ChipRow } from "@/components/ui/ChipRow";
import { MoreLink } from "@/components/ui/MoreLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getFeaturedPhotos, getSceneGroups, toMomentPhotos } from "@/lib/gallery";

/**
 * 첫 화면의 사진 펼침면: 큰 사진 하나와 그 옆 두 장, 아래로 넉 장.
 * 옆의 두 장은 큰 사진(4:5)의 높이를 반씩 나눠 갖는다.
 * 휴대폰은 큰 사진 하나 뒤에 두 장씩.
 * 펼침면 아래에 사진첩 주제 칩(사진 수 함께)을 공용 칩 줄(ChipRow) 한 줄로 두고, 넘치면 옆으로 넘긴다. 누르면 그 주제 페이지 맨 위로 간다.
 * 홈에서는 칩 줄을 위에 붙이지 않는다(붙이는 건 사진첩의 nav 가 한다). 홈 칩은 주제만 둔다.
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
  const groups = getSceneGroups();

  return (
    <section id="moments" aria-labelledby="moments-title" className="scroll-mt-[var(--anchor-top)] px-5 py-section sm:px-8 md:py-section-lg">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel no={4} className="mb-5">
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
        {/* 사진첩과 같은 칩 줄. 휴대폰은 화면 끝까지 이어 그려서 끝 칩이 잘려 보이게(옆으로 더 있다는 표시). 홈에서는 위에 붙이지 않는다. */}
        <nav aria-label="사진 주제" className="-mx-5 mt-10 sm:-mx-8 md:mx-0 md:mt-16">
          <ChipRow className="px-5 sm:px-8 md:px-0">
            {groups.map((group) => (
              <li key={group.id} className="shrink-0">
                <Chip href={`/moments/${group.id}`} label={group.title} count={toMomentPhotos(group.scenes).length} scroll />
              </li>
            ))}
          </ChipRow>
        </nav>
        <MoreLink href="/moments" className="mt-8 md:mt-10">
          사진 전체 보기
        </MoreLink>
      </div>
    </section>
  );
}
