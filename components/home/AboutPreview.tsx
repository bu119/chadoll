import Link from "next/link";
import { Carousel } from "@/components/ui/Carousel";
import { MoreLink } from "@/components/ui/MoreLink";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { aboutPreviewPhoto, homeTraitPhotos, type Photo as PhotoData } from "@/lib/gallery";
import { chadol, getTraits, type TraitId } from "@/lib/site";

type Card = { id: string; title: string; text: string; photo: PhotoData; href: string };

/** 홈 카드에서만 쓰는 순서: 성격(신사·간식·도도함)을 먼저, 좋아하는 것(모험·카페)을 그 뒤, 똑똑함으로 마무리. /about 순서는 그대로다. */
const homeOrder: TraitId[] = ["snack", "cat", "adventure", "cafe", "smart"];

/**
 * 첫 화면의 짧은 소개. 사진 카드 여섯 장을 옆으로 넘긴다(Carousel).
 * 첫 카드는 동네의 "신사", 이어서 소개 페이지와 같은 다섯 가지를 homeOrder 순서로.
 * 홈은 한눈에 보는 곳이라 카드마다 짧은 한 줄(short)과 /about 과 다른 사진(homeTraitPhotos)을 쓴다. 긴 이야기는 /about 에만 둔다.
 * 카드를 누르면 /about 의 그 모습(#trait-snack 등)으로 간다. 신사 카드는 /about 첫머리(프로필)로.
 * 끌어서 넘긴 뒤의 클릭은 Carousel(Embla)이 막는다.
 */
export function AboutPreview() {
  const traits = getTraits();
  const cards: Card[] = [
    { id: "gentleman", title: "동네 신사", text: chadol.gentlemanShort, photo: aboutPreviewPhoto, href: "/about" },
    ...homeOrder
      .flatMap((id) => traits.filter((trait) => trait.id === id))
      .map((trait) => ({
        id: trait.id,
        title: trait.title,
        text: trait.short,
        photo: homeTraitPhotos[trait.id],
        href: `/about#trait-${trait.id}`,
      })),
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-[var(--anchor-top)] px-5 py-section sm:px-8 md:py-section-lg">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel no={2} className="mb-5">
            ABOUT
          </SectionLabel>
          <h2 id="about-title" className="text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
            차돌이는요
          </h2>
        </Reveal>

        <Reveal order={1} className="mt-10 md:mt-12">
          <Carousel
            label="차돌이 소개"
            slideClassName="basis-[85%] sm:basis-1/2 lg:basis-1/3"
            slides={cards.map((card) => (
              <article key={card.id}>
                {/* 소개 페이지 자란 모습처럼, 마우스를 올리면 사진이 틀 안에서 2% 다가온다. */}
                <Link
                  href={card.href}
                  className="block [&_img]:transition-transform [&_img]:duration-500 [&_img]:ease-out motion-safe:[&:hover_img]:scale-[1.02]"
                >
                  <Photo photo={card.photo} ratio="3/4" sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 85vw" />
                  <h3 className="mt-5 text-xl font-semibold text-ink sm:text-2xl">{card.title}</h3>
                  <p className="mt-2 break-keep text-lg leading-[1.7] text-ink">
                    {card.text}
                    <span className="sr-only"> · 소개 페이지에서 더 보기</span>
                  </p>
                </Link>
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
