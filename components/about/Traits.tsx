import { MoreLink } from "@/components/ui/MoreLink";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";
import { getDiary } from "@/lib/diary";
import { traitPhotos } from "@/lib/gallery";
import { getTraits } from "@/lib/site";

/** 데스크톱 자리: 첫 모습은 크게, 둘째는 옆에 작게, 나머지 셋은 나란히 */
const places = ["md:col-span-7", "md:col-span-4 md:col-start-9 md:self-end", "md:col-span-4", "md:col-span-4", "md:col-span-4"];

/**
 * 차돌이의 다섯 가지 모습. 모습마다 그 모습이 드러난 일기로 이어진다.
 * 휴대폰은 첫 모습만 크게 두고, 나머지는 사진과 글을 나란히 놓되 사진 자리를 좌우로 번갈아 바꾼다.
 */
export function Traits() {
  return (
    <section className="wrap mt-24 md:mt-44">
      <SectionHead title="어디서든 매력쟁이" />
      <ul className="grid gap-9 md:mt-10 md:grid-cols-12 md:gap-x-6 md:gap-y-[72px]">
        {getTraits().map((trait, i) => {
          const diary = getDiary(trait.diary);
          const side = i === 0 ? "" : "max-md:grid max-md:grid-cols-2 max-md:items-center max-md:gap-4";
          return (
            <li key={trait.id} id={`trait-${trait.id}`} className={`${places[i]} ${side}`}>
              <Photo
                photo={traitPhotos[trait.id]}
                ratio="4/5"
                sizes={i === 0 ? "(min-width: 860px) 55vw, 100vw" : "(min-width: 860px) 32vw, 50vw"}
                className={i === 0 ? "md:[&>div]:aspect-[1.12]" : i % 2 === 0 ? "max-md:order-2" : ""}
              />
              <div className={i === 0 ? "mt-3.5" : "md:mt-3.5"}>
                <h3 className="text-[22px] font-semibold leading-snug tracking-[-0.02em] md:text-[25px]">{trait.title}</h3>
                <p className="mt-1">{trait.text}</p>
                {diary ? (
                  <MoreLink href={`/stories/${diary.slug}`} className="mt-1">
                    일기에서 보기
                    <span className="sr-only">: {diary.title}</span>
                  </MoreLink>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
