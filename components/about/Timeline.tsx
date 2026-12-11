import Link from "next/link";
import { GrowingUp, type GrowthFrame } from "@/components/about/GrowingUp";
import { AgeText } from "@/components/home/AgeText";
import { DaysText } from "@/components/home/DaysText";
import { Photo, type PhotoRatio } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { getAdoption, getDaysTogetherAt, getTakenDate } from "@/lib/date";
import { ageHref, getGrowthPhotos, getMomentsByAge, type GrowthPhoto } from "@/lib/gallery";
import { getTodaySnapshot } from "@/lib/today";

/**
 * /about 을 마무리하는 장. 제목을 한 단계 크게, 위 여백을 더 둔다(Section tone="finale").
 * 맨 위는 넘겨보기(GrowingUp): 나이별 대표 사진이 큰 칸 하나에서 생후 3개월부터 지금까지 넘어가고,
 *   옆의 연도·나이·함께한 날이 같이 바뀐 뒤 리드줄이 그려진다.
 * 아래 격자는 같은 나이별 대표 사진 모두(나이마다 한 장, 솜뭉치 시절만 두 장). 나이는 사진 찍은 달로 계산한다.
 * 사진(과 그 아래 글)을 누르면 사진첩의 그 나이 묶음(/moments/age/[나이])으로 간다.
 * 설명은 시간 순서의 한 단락: 우리 집에 온 날(생후 N개월) → 오늘로 N일째·지금 나이 → 한 살 한 살 자라 온 모습 · 누르면 그 무렵 사진.
 * 사진은 화면에 들어오면 홈과 같은 Reveal 로 나타난다.
 */
type Place = { item: string; ratio: PhotoRatio; sizes: string };

/** 사진첩과 같이, 마우스를 올리면 사진이 틀 안에서 2% 다가온다. */
const zoomLink =
  "block [&_img]:transition-transform [&_img]:duration-500 [&_img]:ease-out motion-safe:[&:hover_img]:scale-[1.02]";

/**
 * 가운데 사진 격자. 휴대폰 2열, 데스크톱 12칸에 한 줄 네 장(3칸씩).
 * 네 장씩 딱 나뉘지 않으면 끝의 몇 줄을 세 장(4칸씩)으로 바꿔 빈칸 없이 끝낸다: 남는 장이 1·2·3이면 끝 9·6·3장을 세 장씩.
 * 휴대폰에서 장수가 홀수면 마지막 한 장을 두 칸 크게 둔다.
 * 엇갈림: 휴대폰은 오른쪽 칸, 데스크톱은 줄마다 짝수 번째 칸을 내린다.
 */
function placeOf(index: number, count: number): Place {
  const tail = [0, 9, 6, 3][count % 4] ?? 0;
  const inTail = index >= count - tail;
  const position = inTail ? (index - (count - tail)) % 3 : index % 4;
  const desktop = inTail ? "md:col-span-4" : "md:col-span-3";
  const desktopShift = position % 2 === 1 ? "md:mt-16" : "md:mt-0";
  const wideOnPhone = count % 2 === 1 && index === count - 1;
  const phone = wideOnPhone ? "col-span-2" : index % 2 === 1 ? "mt-12" : "";
  return {
    item: `${phone} ${desktop} ${desktopShift}`,
    ratio: "3/4",
    sizes: wideOnPhone ? "(min-width: 768px) 30vw, 100vw" : inTail ? "(min-width: 768px) 30vw, 46vw" : "(min-width: 768px) 22vw, 46vw",
  };
}

function Num({ children }: { children: number }) {
  return <span className="font-serif lining-nums">{children}</span>;
}

/** "생후 3개월" · "2살" · "지금 · 12살" */
function AgeLabel({ taken, now }: { taken: string; now: boolean }) {
  const { age, months } = getTakenDate(taken);
  if (age < 1) {
    return (
      <>
        생후 <Num>{months}</Num>개월
      </>
    );
  }
  return (
    <>
      {now ? "지금 · " : null}
      <Num>{age}</Num>살
    </>
  );
}

/** 사진이 속한 사진첩 나이 묶음 주소. 묶음이 없으면(있을 수 없지만) 나이별 전체로. */
function growthHref(photo: GrowthPhoto): string {
  const group = getMomentsByAge(getTakenDate(photo.taken).age);
  return group ? ageHref(group) : "/moments/age";
}

/** 사진 + "2014 · 생후 3개월" + 메모 */
function GrowthLink({ photo, ratio, sizes, now }: { photo: GrowthPhoto; ratio: PhotoRatio; sizes: string; now: boolean }) {
  return (
    <Link href={growthHref(photo)} className={zoomLink}>
      <Photo photo={photo} ratio={ratio} sizes={sizes} />
      <p className="mt-3 text-lg font-semibold leading-snug text-ink">
        <Num>{getTakenDate(photo.taken).year}</Num>
        <span className="text-shade"> · </span>
        <AgeLabel taken={photo.taken} now={now} />
      </p>
      <p className="mt-1 break-keep text-lg text-shade">
        {photo.note}
        <span className="sr-only"> · 그 무렵 사진 더 보기</span>
      </p>
    </Link>
  );
}

/** 넘겨보기 한 장. 나이 글은 AgeLabel 과 같은 규칙(1살 전은 "생후 N개월"). */
function toFrame(photo: GrowthPhoto): GrowthFrame {
  const { year, age, months } = getTakenDate(photo.taken);
  return {
    photo,
    href: growthHref(photo),
    year,
    age: age < 1 ? { prefix: "생후 ", n: months, unit: "개월" } : { n: age, unit: "살" },
    days: getDaysTogetherAt(photo.taken),
  };
}

export async function Timeline() {
  const { age, daysTogether } = await getTodaySnapshot();
  const adoption = getAdoption();
  const photos = getGrowthPhotos();

  return (
    <Section
      id="timeline"
      tone="finale"
      title="솜뭉치에서 신사로"
      description={
        // 태블릿부터는 한 문장씩 한 줄에 둬서 "12살 / 의젓한"처럼 어색하게 끊기지 않게 한다.
        <>
          <span className="sm:block">
            <Num>{adoption.year}</Num>년 <Num>{adoption.month}</Num>월 <Num>{adoption.day}</Num>일, 생후{" "}
            <Num>{adoption.months}</Num>개월 작은 솜뭉치가 우리 집에 왔어요.
          </span>{" "}
          <span className="sm:block">
            오늘로{" "}
            <span className="font-serif lining-nums">
              <DaysText serverDays={daysTogether} />
            </span>
            일째, 이제는{" "}
            <span className="font-serif lining-nums">
              <AgeText serverAge={age} />
            </span>
            살 의젓한 신사예요.
          </span>{" "}
          <span className="sm:block">한 살 한 살 자라 온 모습이에요. 사진을 누르면 그 무렵 사진을 더 볼 수 있어요.</span>
        </>
      }
    >
      <GrowingUp frames={photos.map(toFrame)} serverDays={daysTogether} />

      <ol className="mt-20 grid grid-cols-2 gap-x-4 gap-y-10 sm:mt-28 md:grid-cols-12 md:gap-x-8 md:gap-y-12">
        {photos.map((photo, index) => {
          const place = placeOf(index, photos.length);
          return (
            <li key={photo.id} className={place.item}>
              <Reveal order={index % 2}>
                <GrowthLink photo={photo} ratio={place.ratio} sizes={place.sizes} now={index === photos.length - 1} />
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
