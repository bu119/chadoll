import { Photo, type PhotoRatio } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { traitPhotos } from "@/lib/gallery";
import { getTraits, type Trait } from "@/lib/site";

/**
 * 차돌이의 다섯 가지 모습. 같은 모양 카드를 반복하지 않도록 자리마다 놓는 방식을 바꾼다.
 * 데스크톱(12칸)은 사진과 글이 늘 격자 바깥 끝에 붙고, 글은 4칸 너비에 사진 아래 끝과 맞춘다.
 * 1: 큰 사진(1–7칸, 4:5) 왼쪽 + 글 오른쪽 / 2: 글 왼쪽 + 정사각형 사진(6–12칸) 오른쪽
 * 3·4: 작은 사진 두 장(1–5칸 · 8–12칸)을 엇갈려서 / 5: 1을 좌우로 뒤집어 큰 사진을 오른쪽에
 * 모습 이름 위에는 작은 번호(01–05)를 둔다. 화면 읽기 프로그램에는 숨긴다.
 * 프로필 · 어디서든 매력쟁이 · 솜뭉치에서 신사로 세 장으로 읽히게 제목(h2)과 설명을 보인다. 모습 이름은 h3.
 * 사진과 글은 화면에 들어오면 홈과 같은 Reveal 로 나타난다(글이 100ms 늦게).
 */
type Place = { wrap: string; photo: string; text: string; ratio: PhotoRatio; sizes: string };

const places: Place[] = [
  {
    wrap: "md:col-span-full md:grid md:grid-cols-12 md:items-end md:gap-8",
    photo: "md:col-span-7",
    text: "mt-5 md:col-span-4 md:col-start-9 md:mt-0 md:pb-4",
    ratio: "4/5",
    sizes: "(min-width: 768px) 55vw, 100vw",
  },
  {
    wrap: "md:col-span-full md:grid md:grid-cols-12 md:items-end md:gap-8",
    photo: "md:order-2 md:col-span-7 md:col-start-6",
    text: "mt-5 md:order-1 md:col-span-4 md:col-start-1 md:row-start-1 md:mt-0 md:pb-4",
    ratio: "1/1",
    sizes: "(min-width: 768px) 55vw, 100vw",
  },
  {
    wrap: "grid grid-cols-[2fr_3fr] items-center gap-5 md:col-span-5 md:block",
    photo: "",
    text: "md:mt-5",
    ratio: "3/4",
    sizes: "(min-width: 768px) 40vw, 40vw",
  },
  {
    wrap: "grid grid-cols-[2fr_3fr] items-center gap-5 md:col-span-5 md:col-start-8 md:mt-28 md:block",
    photo: "",
    text: "md:mt-5",
    ratio: "3/4",
    sizes: "(min-width: 768px) 40vw, 40vw",
  },
  {
    wrap: "md:col-span-full md:grid md:grid-cols-12 md:items-end md:gap-8",
    photo: "md:order-2 md:col-span-7 md:col-start-6",
    text: "mt-5 md:order-1 md:col-span-4 md:col-start-1 md:row-start-1 md:mt-0 md:pb-4",
    ratio: "4/5",
    sizes: "(min-width: 768px) 55vw, 100vw",
  },
];

function TraitItem({ trait, place, no }: { trait: Trait; place: Place; no: number }) {
  return (
    // 홈 카드에서 이 모습으로 바로 오는 주소(/about#trait-snack 등). 휴대폰 헤더(--header-h)에도 가리지 않게 띄운다.
    <li id={`trait-${trait.id}`} className={`scroll-mt-[calc(var(--header-h)+1rem)] ${place.wrap}`}>
      <Reveal className={place.photo}>
        <Photo photo={traitPhotos[trait.id]} ratio={place.ratio} sizes={place.sizes} />
      </Reveal>
      <Reveal order={1} className={place.text}>
        <p aria-hidden className="mb-2 font-serif text-base lining-nums tracking-[0.1em] text-shade">
          {String(no).padStart(2, "0")}
        </p>
        <h3 className="break-keep text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">{trait.title}</h3>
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
      <ul className="space-y-14 md:grid md:grid-cols-12 md:gap-x-8 md:gap-y-24 md:space-y-0">
        {getTraits().map((trait, i) => (
          <TraitItem key={trait.id} trait={trait} place={places[i] ?? places[2]} no={i + 1} />
        ))}
      </ul>
    </Section>
  );
}
