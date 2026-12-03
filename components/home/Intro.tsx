import { SocialLinks } from "@/components/layout/SocialLinks";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { chadol, site } from "@/lib/site";

/**
 * 표지 바로 아래 인사. 페이지의 제목(h1)이 여기 있다. honey 바탕으로 바로 아래 ABOUT(paper)과 구분한다. 라벨은 번호 없이 HELLO 만.
 * 휴대폰: 라벨 → 큰 이름 → 소개 → SNS. 데스크톱: 왼쪽 큰 이름, 오른쪽 아래 소개와 SNS.
 */
export function Intro() {
  return (
    <section id="hello" aria-labelledby="hello-title" className="scroll-mt-20 bg-honey px-5 py-section sm:px-8 md:py-section-lg">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12 md:items-end md:gap-8">
        <Reveal className="md:col-span-7">
          <SectionLabel className="mb-6">
            HELLO
          </SectionLabel>
          <h1 id="hello-title" className="break-keep text-ink">
            <span className="block text-[clamp(1.375rem,3.2vw,1.875rem)] font-medium leading-snug text-shade">
              {site.tagline},
            </span>
            <span className="mt-2 block text-[clamp(3.5rem,11vw,6.5rem)] font-bold leading-[1.05] tracking-[-0.03em]">
              {chadol.fullName}
            </span>
          </h1>
        </Reveal>
        <Reveal order={1} className="md:col-span-5 md:pb-3">
          <p className="max-w-[30ch] break-keep text-xl leading-[1.75] text-ink">
            간식과 산책을 사랑하는 {chadol.breedName}이에요. 차돌이의 하루를 천천히 구경하고 가세요.
          </p>
          <SocialLinks className="mt-6" />
        </Reveal>
      </div>
    </section>
  );
}
