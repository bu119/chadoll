import { Carousel } from "@/components/ui/Carousel";
import { MoreLink } from "@/components/ui/MoreLink";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { aboutPreviewPhoto, traitPhotos, type Photo as PhotoData } from "@/lib/gallery";
import { chadol, getTraits } from "@/lib/site";

type Card = { id: string; title: string; text: string; photo: PhotoData };

/**
 * 첫 화면의 짧은 소개. 사진 카드 여섯 장을 옆으로 넘긴다(Carousel).
 * 첫 카드는 동네의 "신사"(성격 소개), 이어서 소개 페이지와 같은 다섯 가지. 자세한 내용은 /about 에 있다.
 */
export function AboutPreview() {
  const cards: Card[] = [
    { id: "gentleman", title: "동네의 신사", text: chadol.personality, photo: aboutPreviewPhoto },
    ...getTraits().map((trait) => ({ ...trait, photo: traitPhotos[trait.id] })),
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20 px-5 py-section sm:px-8 md:py-section-lg">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel no={1} className="mb-5">
            ABOUT
          </SectionLabel>
          <h2 id="about-title" className="text-3xl font-bold tracking-[-0.02em] text-cocoa sm:text-4xl">
            차돌이는요
          </h2>
        </Reveal>

        <Reveal order={1} className="mt-10 md:mt-12">
          <Carousel
            label="차돌이 소개"
            slideClassName="basis-[85%] sm:basis-1/2 lg:basis-1/3"
            slides={cards.map((card) => (
              <article key={card.id}>
                <Photo photo={card.photo} ratio="3/4" sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 85vw" />
                <h3 className="mt-5 text-xl font-semibold text-cocoa sm:text-2xl">{card.title}</h3>
                <p className="mt-2 break-keep text-lg leading-[1.7] text-cocoa">{card.text}</p>
              </article>
            ))}
          />
        </Reveal>

        <MoreLink href="/about" className="mt-8">
          차돌이 더 알아보기
        </MoreLink>
      </div>
    </section>
  );
}
