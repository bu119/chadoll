import { Photo, type PhotoRatio } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { traitPhotos } from "@/lib/gallery";
import { getTraits, type Trait } from "@/lib/site";

/**
 * 차돌이의 다섯 가지 모습. 첫 모습(lead)만 크게, 나머지 넷은 같은 크기로 2×2 에 둔다.
 * 데스크톱(12칸): lead 는 1:1 사진(1–7칸) + 글(9–12칸, 세로 가운데). 나머지는 4:5 사진(5칸씩, 1–5칸 · 8–12칸)에 글은 사진 아래,
 *   오른쪽 칸은 살짝 내려 엇갈리게 한다.
 * 휴대폰: lead 는 사진 전체 폭 → 글, 나머지는 작은 사진 옆에 글.
 * 모습 이름 위에는 작은 번호(01–05)를 둔다. 화면 읽기 프로그램에는 숨긴다.
 * 프로필 · 어디서든 매력쟁이 · 솜뭉치에서 신사로 세 장으로 읽히게 제목(h2)과 설명을 보인다. 모습 이름은 h3.
 * 사진과 글은 화면에 들어오면 홈과 같은 Reveal 로 나타난다(글이 100ms 늦게).
 */
type Place = { wrap: string; photo: string; text: string; title: string; ratio: PhotoRatio; sizes: string };

const lead: Place = {
  wrap: "md:col-span-full md:mb-8 md:grid md:grid-cols-12 md:items-center md:gap-8",
  photo: "md:col-span-7",
  text: "mt-5 md:col-span-4 md:col-start-9 md:mt-0",
  title: "text-2xl sm:text-3xl",
  ratio: "1/1",
  sizes: "(min-width: 768px) 55vw, 100vw",
};

/**
 * 2×2 의 한 칸. side 가 right 면 오른쪽 칸(8–12칸)에 두고 살짝 내린다(mt-16).
 * 바로가기로 올 때 오른쪽 칸은 내린 만큼 더 띄워, 같은 줄 왼쪽 사진이 헤더에 가리지 않게 한다.
 */
function cell(side: "left" | "right"): Place {
  return {
    wrap: `grid grid-cols-[2fr_3fr] items-center gap-5 md:col-span-5 md:block ${
      side === "left" ? "md:col-start-1" : "md:col-start-8 md:mt-16 md:scroll-mt-[calc(var(--anchor-top)+1rem+4rem)]"
    }`,
    photo: "",
    text: "md:mt-5",
    title: "text-xl sm:text-2xl",
    ratio: "4/5",
    sizes: "(min-width: 768px) 38vw, 40vw",
  };
}

const placeOf = (index: number): Place => (index === 0 ? lead : cell(index % 2 === 1 ? "left" : "right"));

function TraitItem({ trait, place, no }: { trait: Trait; place: Place; no: number }) {
  return (
    // 홈 카드에서 이 모습으로 바로 오는 주소(/about#trait-snack 등). 위에 붙은 헤더(--anchor-top) 아래로 조금 띄운다.
    <li id={`trait-${trait.id}`} className={`scroll-mt-[calc(var(--anchor-top)+1rem)] ${place.wrap}`}>
      <Reveal className={place.photo}>
        <Photo photo={traitPhotos[trait.id]} ratio={place.ratio} sizes={place.sizes} />
      </Reveal>
      <Reveal order={1} className={place.text}>
        <p aria-hidden className="mb-2 font-serif text-base lining-nums tracking-[0.1em] text-shade">
          {String(no).padStart(2, "0")}
        </p>
        <h3 className={`break-keep font-semibold tracking-[-0.02em] text-ink ${place.title}`}>{trait.title}</h3>
        <p className="mt-2 break-keep text-lg text-ink sm:text-xl">{trait.text}</p>
      </Reveal>
    </li>
  );
}

export function Traits() {
  return (
    <Section
      id="traits"
      tone="band"
      title="어디서든 매력쟁이"
      description={
        // 솜뭉치에서 신사로와 같이, 태블릿부터는 한 문장씩 한 줄에 둔다.
        <>
          <span className="sm:block">간식 앞에선 사냥꾼, 낯선 길에선 모험가, 카페에선 단골 손님.</span>{" "}
          <span className="sm:block">새침하다가도 간식을 보면 슬그머니 다가가고, 말도 척척 알아들어요.</span>
        </>
      }
    >
      <ul className="space-y-14 md:grid md:grid-cols-12 md:gap-x-8 md:gap-y-16 md:space-y-0">
        {getTraits().map((trait, i) => (
          <TraitItem key={trait.id} trait={trait} place={placeOf(i)} no={i + 1} />
        ))}
      </ul>
    </Section>
  );
}
