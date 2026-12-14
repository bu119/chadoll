import { SocialLinks } from "@/components/layout/SocialLinks";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { helloPhoto } from "@/lib/gallery";
import { chadol, site } from "@/lib/site";

/**
 * 표지 바로 아래 인사. 페이지의 제목(h1)이 여기 있다. honey 바탕으로 바로 아래 ABOUT(paper)과 구분한다.
 * 이름은 표지의 CHADOLL 보다 한 단계 작게 둬서 서로 다투지 않게 한다.
 * 휴대폰: 라벨 → 이름 → 사진(폭의 3/4, 최대 320px) → 소개 → SNS.
 * 데스크톱: 왼쪽에 라벨 → 이름 → 소개 → SNS 를 한 줄기로, 오른쪽에 4:5 사진 하나.
 *   사진 높이(274px 너비 → 약 343px)를 글 묶음 높이에 맞춰 위·아래 끝이 나란하다.
 * honey 바탕이라 사진 불러오기 전 바탕은 apricot(--photo-bg)으로 준다.
 */
export function Intro() {
  return (
    <section
      id="hello"
      aria-labelledby="hello-title"
      className="scroll-mt-[var(--anchor-top)] bg-honey px-5 py-section sm:px-8 md:py-section-lg [--photo-bg:var(--color-apricot)]"
    >
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12 md:gap-x-8 md:gap-y-8">
        <Reveal className="md:col-span-7 md:row-start-1">
          <SectionLabel no={1} className="mb-6">
            HELLO
          </SectionLabel>
          <h1 id="hello-title" className="break-keep text-ink">
            <span className="block text-[clamp(1.375rem,3.2vw,1.875rem)] font-medium leading-snug text-shade">
              {site.tagline},
            </span>
            <span className="mt-2 block text-[clamp(2.75rem,7vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.03em]">
              {chadol.fullName}
            </span>
          </h1>
        </Reveal>
        <Reveal order={1} className="md:col-span-4 md:col-start-9 md:row-span-2 md:row-start-1 md:self-end md:justify-self-end">
          <Photo
            photo={helloPhoto}
            ratio="4/5"
            sizes="(min-width: 768px) 274px, 75vw"
            className="w-3/4 max-w-80 md:w-[17.125rem] md:max-w-none"
          />
        </Reveal>
        <Reveal order={2} className="md:col-span-7 md:row-start-2">
          <p className="max-w-[30ch] break-keep text-xl leading-[1.75] text-ink">
            간식과 산책을 사랑하는 {chadol.breedName}이에요. 차돌이의 하루를 천천히 구경하고 가세요.
          </p>
          <SocialLinks className="mt-6" />
        </Reveal>
      </div>
    </section>
  );
}
