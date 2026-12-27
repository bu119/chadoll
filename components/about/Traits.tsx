import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";
import { traitPhotos } from "@/lib/gallery";
import { getTraits } from "@/lib/site";

/** 데스크톱 자리: 첫 모습은 크게, 둘째는 옆에 작게, 나머지 셋은 나란히 */
const places = ["md:col-span-7", "md:col-span-4 md:col-start-9 md:self-end", "md:col-span-4", "md:col-span-4", "md:col-span-4"];

/** 차돌이의 다섯 가지 모습 */
export function Traits() {
  return (
    <section className="wrap mt-28 md:mt-44">
      <SectionHead title="어디서든 매력쟁이" />
      <ul className="grid gap-11 md:mt-10 md:grid-cols-12 md:gap-x-6 md:gap-y-[72px]">
        {getTraits().map((trait, i) => (
          <li key={trait.id} id={`trait-${trait.id}`} className={places[i]}>
            <Photo
              photo={traitPhotos[trait.id]}
              ratio="4/5"
              sizes={i === 0 ? "(min-width: 860px) 55vw, 100vw" : "(min-width: 860px) 32vw, 100vw"}
              className={i === 0 ? "md:[&>div]:aspect-[1.12]" : ""}
            />
            <h3 className="mt-3.5 text-[22px] font-semibold leading-snug tracking-[-0.02em] md:text-[25px]">{trait.title}</h3>
            <p className="mt-1">{trait.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
