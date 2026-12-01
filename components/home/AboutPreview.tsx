import { MoreLink } from "@/components/ui/MoreLink";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { aboutPreviewPhoto } from "@/lib/gallery";
import { chadol } from "@/lib/site";

/** 첫 화면의 짧은 소개. 자세한 내용은 /about 에 있다. */
export function AboutPreview() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20 px-5 py-section sm:px-8 md:py-section-lg">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12 md:items-center md:gap-8">
        <Reveal className="md:col-span-6">
          <SectionLabel no={1} className="mb-5">
            ABOUT
          </SectionLabel>
          <h2 id="about-title" className="text-3xl font-bold tracking-[-0.02em] text-cocoa sm:text-4xl">
            차돌이는요
          </h2>
          <p className="mt-6 max-w-[30ch] break-keep text-2xl font-medium leading-[1.7] text-cocoa">
            {chadol.personality}
          </p>
          <MoreLink href="/about" className="mt-8">
            차돌이 더 알아보기
          </MoreLink>
        </Reveal>
        <Reveal order={1} className="md:col-span-5 md:col-start-8">
          <Photo photo={aboutPreviewPhoto} ratio="4/5" sizes="(min-width: 768px) 40vw, 100vw" />
        </Reveal>
      </div>
    </section>
  );
}
