import { Fragment } from "react";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";
import { traitPhotos } from "@/lib/gallery";
import { getTraits } from "@/lib/site";

/** 데스크톱 자리: 첫 모습은 크게, 둘째는 옆에 작게, 나머지 셋은 나란히 */
const places = ["md:col-span-7", "md:col-span-4 md:col-start-9 md:self-end", "md:col-span-4", "md:col-span-4", "md:col-span-4"];

/**
 * 차돌이의 다섯 가지 모습.
 * 휴대폰은 첫 모습만 한 줄을 다 쓰고, 나머지 넷은 두 칸씩 두 줄로 놓는다. 사진 옆에 글을 두는 친구들과 모양이 겹치지 않는다.
 */
export function Traits() {
  return (
    <section className="wrap mt-24 md:mt-44">
      <SectionHead title="알수록 매력쟁이" />
      <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:mt-10 md:grid-cols-12 md:gap-x-6 md:gap-y-[72px]">
        {getTraits().map((trait, i) => (
          <li key={trait.id} id={`trait-${trait.id}`} className={`${places[i]} ${i === 0 ? "max-md:col-span-2" : ""}`}>
            <Photo
              photo={traitPhotos[trait.id]}
              ratio="4/5"
              sizes={i === 0 ? "(min-width: 860px) 55vw, 100vw" : "(min-width: 860px) 32vw, 50vw"}
              className={i === 0 ? "md:[&>div]:aspect-[1.12]" : ""}
            />
            <h3
              className={`mt-3 font-semibold leading-snug tracking-[-0.02em] md:mt-3.5 md:text-[25px] ${i === 0 ? "text-[22px]" : "text-xl"}`}
            >
              {trait.title}
            </h3>
            {/* 휴대폰은 나눠 적은 말 묶음 사이에서만 줄이 넘어간다. 데스크톱은 한 문장으로 이어진다. */}
            <p className="mt-1">
              {trait.text.map((phrase, n) => (
                <Fragment key={phrase}>
                  {n > 0 ? " " : null}
                  <span className="max-md:inline-block">{phrase}</span>
                </Fragment>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
