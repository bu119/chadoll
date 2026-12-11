import Link from "next/link";
import { AgeText } from "@/components/home/AgeText";
import { DaysText } from "@/components/home/DaysText";
import { Photo, type PhotoRatio } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { getAdoption, getTakenDate } from "@/lib/date";
import { ageHref, getGrowthPhotos, getMomentsByAge, type GrowthPhoto } from "@/lib/gallery";
import { getTodaySnapshot } from "@/lib/today";

/**
 * /about 을 마무리하는 장. honey 띠 바탕(Section tone="finale")에 제목을 한 단계 크게 둔다.
 * 맨 위는 비포·애프터: 처음(생후 3개월)과 지금 사진을 크게 나란히, 그 사이에 "오늘로 N일째"(홈 DAYS 와 같은 계산).
 *   데스크톱은 [사진 | 숫자 | 사진] 한 줄, 휴대폰은 사진 → 숫자 → 사진.
 * 아래 격자는 그 사이 나이들(나이마다 한 장, 솜뭉치 시절만 두 장). 나이는 사진 찍은 달로 계산한다.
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

/** 사진 + "2014 · 생후 3개월" + 메모. 비포·애프터와 격자가 같이 쓴다. */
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

/** 처음과 지금을 크게 나란히, 그 사이에 함께한 날 */
function BeforeAfter({ first, last, daysTogether }: { first: GrowthPhoto; last: GrowthPhoto; daysTogether: number }) {
  const sizes = "(min-width: 768px) 30vw, 100vw";
  return (
    <div className="grid gap-10 md:grid-cols-12 md:items-center md:gap-8">
      {/* 세로로 쌓이는 태블릿 폭에서는 사진이 너무 길어지지 않게 폭을 줄인다. */}
      <Reveal className="sm:max-w-md md:col-span-4 md:max-w-none">
        <GrowthLink photo={first} ratio="3/4" sizes={sizes} now={false} />
      </Reveal>
      <Reveal order={1} className="md:col-span-4 md:text-center">
        <p className="text-xl font-medium text-shade sm:text-2xl">오늘로</p>
        <p className="mt-1 whitespace-nowrap leading-none text-ink">
          <span className="font-serif text-[clamp(3.25rem,7vw,6rem)] font-light lining-nums tabular-nums tracking-[-0.02em]">
            <DaysText serverDays={daysTogether} />
          </span>
          <span className="ml-1 text-3xl font-semibold md:text-2xl lg:text-4xl">일째</span>
        </p>
      </Reveal>
      <Reveal order={2} className="sm:max-w-md md:col-span-4 md:max-w-none">
        <GrowthLink photo={last} ratio="3/4" sizes={sizes} now />
      </Reveal>
    </div>
  );
}

export async function Timeline() {
  const { age, daysTogether } = await getTodaySnapshot();
  const adoption = getAdoption();
  const photos = getGrowthPhotos();
  const first = photos[0];
  const last = photos[photos.length - 1];
  const between = photos.slice(1, -1);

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
      {first && last && first !== last ? <BeforeAfter first={first} last={last} daysTogether={daysTogether} /> : null}

      <ol className="mt-20 grid grid-cols-2 gap-x-4 gap-y-10 sm:mt-28 md:grid-cols-12 md:gap-x-8 md:gap-y-12">
        {between.map((photo, index) => {
          const place = placeOf(index, between.length);
          return (
            <li key={photo.id} className={place.item}>
              <Reveal order={index % 2}>
                <GrowthLink photo={photo} ratio={place.ratio} sizes={place.sizes} now={false} />
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
