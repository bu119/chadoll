import { Photo } from "@/components/ui/Photo";
import { Phrases } from "@/components/ui/Phrases";
import { SectionHead } from "@/components/ui/SectionHead";
import { traitPhotos } from "@/lib/gallery";
import { getTraits } from "@/lib/site";

/** 크게 보여줄 앞쪽 매력 수 */
const LARGE = 2;

/**
 * 차돌이의 여섯 가지 모습.
 * 간식 사냥꾼과 눈빛 공격은 크게, 나머지 넷은 작게 놓는다.
 * 휴대폰은 큰 것이 한 줄을 다 쓰고 작은 것은 두 칸씩, 데스크톱은 위에 두 개, 아래에 네 개다.
 */
export function Traits() {
  return (
    <section className="wrap mt-24 md:mt-44">
      <SectionHead title="알수록 매력쟁이" />
      <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:mt-10 md:grid-cols-12 md:gap-x-6 md:gap-y-[72px]">
        {getTraits().map((trait, i) => (
          <li key={trait.id} id={`trait-${trait.id}`} className={i < LARGE ? "col-span-2 md:col-span-6" : "md:col-span-3"}>
            <Photo
              photo={traitPhotos[trait.id]}
              ratio="4/5"
              sizes={i < LARGE ? "(min-width: 860px) 50vw, 100vw" : "(min-width: 860px) 24vw, 50vw"}
              className={i < LARGE ? "md:[&>div]:aspect-[1.12]" : ""}
            />
            <h3
              className={`mt-3 font-semibold leading-snug tracking-[-0.02em] md:mt-3.5 md:text-[25px] ${i < LARGE ? "text-[22px]" : "text-xl"}`}
            >
              {trait.title}
            </h3>
            <p className="mt-1">
              <Phrases phrases={trait.text} />
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
