import { AgeText } from "@/components/home/AgeText";
import { DaysText } from "@/components/home/DaysText";
import Link from "next/link";
import { Photo, type PhotoRatio } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { getAdoption, getTakenDate } from "@/lib/date";
import { ageHref, getGrowthPhotos, getMomentsByAge, type GrowthPhoto } from "@/lib/gallery";
import { getTodaySnapshot } from "@/lib/today";

/**
 * 나이마다 한 장(솜뭉치 시절만 두 장), 아기 때부터 지금까지 자라 온 모습. 나이는 사진 찍은 달로 계산한다.
 * 사진(과 그 아래 글)을 누르면 사진첩의 그 나이 묶음(/moments/age/[나이])으로 간다.
 * 휴대폰: 처음·마지막은 두 칸 크게, 사이는 두 장씩 엇갈려 놓는다.
 * 데스크톱: 처음 사진 옆에 작은 사진 네 장(2×2), 아래 줄에 작은 사진 두 장과 마지막(지금) 사진.
 * 설명은 시간 순서의 한 단락: 우리 집에 온 날(생후 N개월) → 오늘로 N일째(홈 DAYS 와 같은 계산)·지금 나이 → 한 살 한 살 자라 온 모습 · 누르면 그 무렵 사진.
 * 사진은 화면에 들어오면 홈과 같은 Reveal 로 나타난다(둘씩 100ms 차이).
 */
type Place = { item: string; ratio: PhotoRatio; sizes: string };

const big = "(min-width: 768px) 46vw, 100vw";
const small = "(min-width: 768px) 22vw, 46vw";

function placeOf(index: number, count: number): Place {
  // 아기 사진은 귀가 사진 맨 위에 닿아 있어서 원본 비율(3:4) 그대로 둔다.
  if (index === 0) return { item: "col-span-2 md:row-span-2", ratio: "3/4", sizes: big };
  // 가운데 사진이 넷씩 딱 나뉘면(모두 10장, 14장 …) 아기 사진과 마주 보게 "지금" 사진도
  // 두 줄 높이로 오른쪽 아래에 놓는다. 데스크톱은 빈칸 없이, 휴대폰은 두 장씩 짝이 맞는다.
  if ((count - 2) % 4 === 0) {
    if (index === count - 1) {
      // 마지막 사진은 순서상 맨 뒤라서, 데스크톱에서는 마지막 두 줄의 오른쪽 칸에 직접 놓는다.
      const rowStart: Record<number, string> = { 10: "md:row-start-3", 14: "md:row-start-5" };
      return { item: `col-span-2 md:col-start-3 md:row-span-2 ${rowStart[count] ?? ""}`, ratio: "3/4", sizes: big };
    }
    return { item: index % 2 === 0 ? "mt-12 md:mt-0" : "", ratio: "3/4", sizes: small };
  }
  if (index === count - 1) return { item: "col-span-2 md:self-end", ratio: "1/1", sizes: big };
  // 휴대폰에서는 둘씩 짝지은 오른쪽 사진을, 데스크톱 아래 줄에서는 두 번째 사진을 내려 엇갈리게 한다.
  const right = index % 2 === 0 ? "mt-12" : "";
  const lastRow = index >= 5 ? (index % 2 === 0 ? "md:mt-16" : "md:mt-0") : "md:mt-0";
  return { item: `${right} ${lastRow}`, ratio: "3/4", sizes: small };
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

function GrowthItem({ photo, place, now, order }: { photo: GrowthPhoto; place: Place; now: boolean; order: number }) {
  return (
    <li className={place.item}>
      <Reveal order={order}>
        {/* 사진첩과 같이, 마우스를 올리면 사진이 틀 안에서 2% 다가온다. */}
        <Link
          href={growthHref(photo)}
          className="block [&_img]:transition-transform [&_img]:duration-500 [&_img]:ease-out motion-safe:[&:hover_img]:scale-[1.02]"
        >
          <Photo photo={photo} ratio={place.ratio} sizes={place.sizes} />
          <p className="mt-3 text-lg font-semibold leading-snug text-ink">
            <Num>{getTakenDate(photo.taken).year}</Num>
            <span className="text-shade"> · </span>
            <AgeLabel taken={photo.taken} now={now} />
          </p>
          <p className="mt-1 break-keep text-base text-shade">
            {photo.note}
            <span className="sr-only"> · 그 무렵 사진 더 보기</span>
          </p>
        </Link>
      </Reveal>
    </li>
  );
}

export async function Timeline() {
  const { age, daysTogether } = await getTodaySnapshot();
  const adoption = getAdoption();
  const photos = getGrowthPhotos();

  return (
    <Section
      id="timeline"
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
      <ol className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-8 md:gap-y-12">
        {photos.map((photo, index) => (
          <GrowthItem
            key={photo.id}
            photo={photo}
            place={placeOf(index, photos.length)}
            now={index === photos.length - 1}
            order={index % 2}
          />
        ))}
      </ol>
    </Section>
  );
}
