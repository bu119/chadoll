"use client";

import { useState } from "react";
import { PhotoButton } from "@/components/moments/PhotoViewer";
import type { Photo, SceneId } from "@/lib/gallery";

/** 휴대폰에서는 장면마다 이만큼만 먼저 보여주고, 나머지는 "더 보기"로 펼친다. */
const MOBILE_VISIBLE = 5;
/** 숨길 사진이 이보다 적으면 접지 않고 다 보여준다. 한두 장 때문에 단추를 누르게 하지 않는다. */
const MIN_HIDDEN = 3;

/**
 * 장면 하나를 잡지의 펼침면처럼 놓는 방식.
 * 휴대폰은 공통: 첫 사진은 크게(4:5), 나머지는 두 장씩 3:4(쉼표 사진은 크게 4:5).
 * 데스크톱은 방식마다 사진 크기와 자리를 다르게 한다.
 */
type Spread = "lead" | "pair" | "text" | "strip" | "single";

// 이웃한 장면끼리 다른 방식을 쓴다.
const spreadOf: Record<SceneId, Spread> = {
  // lib/gallery.ts 의 장면 순서대로
  puppy: "text",
  "age-one": "pair",
  "age-two": "lead",
  spring: "text",
  sea: "pair",
  autumn: "lead",
  winter: "text",
  walk: "pair",
  rain: "strip",
  picnic: "text",
  cafe: "lead",
  snack: "strip", // 넉 장뿐이라 pair 로는 마지막 줄에 빈칸이 남는다
  friends: "text",
  closeup: "lead",
};

// 나이별 묶음처럼 정해 둔 방식이 없는 묶음은 이 순서를 돌려 가며 써서 이웃끼리 겹치지 않게 한다.
const cycle: Spread[] = ["text", "pair", "lead"];

/** 펼침면 하나: 장면이나 나이별 묶음. 제목 옆 찍은 해와 메모는 없으면 두지 않는다. */
export type SpreadSection = { id: string; title: string; note?: string; years?: string | null; photos: Photo[] };

function isSceneId(id: string): id is SceneId {
  return id in spreadOf;
}

/** 장면은 spreadOf 대로, 그 밖의 묶음은 차례대로. 사진이 한두 장뿐이면 그 수에 맞는 방식으로 바꾼다. */
function pickSpread(section: SpreadSection, index: number): Spread {
  const n = section.photos.length;
  if (n === 1) return "single";
  if (n === 2) return "pair";
  const spread = isSceneId(section.id) ? spreadOf[section.id] : cycle[index % cycle.length];
  if (spread === "strip" && n > 4) return "pair";
  return spread;
}

// 첫 사진 / 둘째 / 셋째 다음부터 줄지어 놓는 사진. 앞의 몇 장을 특별하게 놓는지는 방식마다 다르다.
const featuredCount: Record<Spread, number> = { lead: 3, pair: 2, text: 2, strip: 0, single: 1 };

const heading: Record<Spread, string> = {
  lead: "md:col-span-full",
  pair: "md:col-span-full",
  text: "md:col-span-3 md:self-end md:pb-2",
  strip: "md:col-span-full",
  single: "md:col-span-4 md:self-end md:pb-2",
};

const special: Record<Spread, string[]> = {
  // 큰 사진(4:5)이 왼쪽 두 줄을 차지하고, 오른쪽 두 장이 그 높이를 반씩 나눈다.
  lead: [
    "md:col-span-7 md:row-span-2",
    "aspect-[3/4] md:col-span-5 md:aspect-auto md:h-full",
    "aspect-[3/4] md:col-span-5 md:aspect-auto md:h-full",
  ],
  // 두 장을 엇갈려서
  pair: ["md:col-span-5 md:aspect-[3/4]", "md:col-span-5 md:col-start-8 md:mt-24 aspect-[3/4]"],
  // 글 옆에 큰 사진 하나, 작은 사진 하나를 아래 맞춰서
  text: ["md:col-span-5 md:aspect-[4/5]", "md:col-span-4 md:self-end aspect-[3/4]"],
  strip: [],
  // 한 장뿐이면 글 옆에 보통 크기로
  single: ["md:col-span-4 md:col-start-6 md:aspect-[3/4]"],
};

/** 휴대폰 작은 사진의 비율. 원본(3:4) 그대로라 귀·발이 잘리지 않는다. 정사각형보다 장면이 13~25% 길어지지만 30%를 넘지 않아 3:4로 둔다. */
const MOBILE_SMALL = "aspect-[3/4]";

/**
 * 줄지어 놓는 사진 사이의 "쉼표" 사진. 줄지어 놓는 사진이 9장 이상이면 8장쯤마다 한 장을 크게(4:5) 키워 숨을 돌린다.
 * 쉼표 묶음은 쉼표 사진과 그 옆 작은 사진들이 두 줄을 꽉 채운다. 왼쪽·오른쪽을 번갈아 놓는다.
 * - 6칸 쉼표 + 옆에 3칸짜리 넉 장(2×2). 기본.
 * - 8칸 쉼표 + 옆에 4칸짜리 두 장(위아래). 넉 장으로는 마지막 줄에 빈칸이 남을 때만 쓴다.
 * 옆 사진은 쉼표 높이에 맞춰 늘어나서 거의 4:5가 된다(lead 와 같은 방식).
 */
type CommaUnit = 5 | 3;
type Part = { run: number } | { unit: CommaUnit };

/** 줄지어 놓는 사진 m장이 12칸 줄을 빈칸 없이 채울 수 있는지. 한 줄에 넉 장(3칸) 또는 석 장(4칸)이라 1·2·5장은 못 채운다. */
function fillable(m: number): boolean {
  return m === 0 || m === 3 || m === 4 || m >= 6;
}

/**
 * 줄지어 놓는 사진 count 장을 [보통 줄, 쉼표 묶음, 보통 줄 …]로 나눈다. 쉼표는 9장마다 한 장쯤이고,
 * 9·18번째 자리에 가깝게 두되 모든 보통 줄이 빈칸 없이 차도록 자리를 당기거나 미룬다. 8칸 쉼표는 꼭 필요할 때만 쓴다.
 */
function commaPlan(count: number): Part[] {
  // 9장부터 한 장, 그 뒤로는 옆 사진까지 들어갈 자리가 있을 때마다 9장에 한 장.
  const commas = count < 9 ? 0 : Math.max(1, Math.floor((count - 4) / 9));
  let best: { parts: Part[]; cost: number } | undefined;
  const search = (left: number, k: number, parts: Part[], used: number, cost: number) => {
    if (best && cost >= best.cost) return;
    if (k === commas) {
      if (fillable(left)) best = { parts: [...parts, { run: left }], cost };
      return;
    }
    for (const unit of [5, 3] as const) {
      for (let run = 0; run + unit <= left; run += 1) {
        if (!fillable(run)) continue;
        const ideal = 9 * k + 8;
        const extra = unit === 3 ? 3 : 0;
        search(left - run - unit, k + 1, [...parts, { run }, { unit }], used + run + unit, cost + Math.abs(used + run - ideal) + extra);
      }
    }
  };
  search(count, 0, [], 0, 0);
  return best?.parts ?? [{ run: count }];
}

/**
 * 줄지어 놓는 사진의 너비(보통 줄): 한 줄에 넉 장(3칸씩)을 놓고, 넉 장씩 딱 나뉘지 않으면 끝의 몇 줄을 석 장(4칸씩)으로 바꿔
 * 마지막 줄에 빈칸이 남지 않게 한다. 남는 장이 1·2·3이면 끝 9·6·3장을 석 장씩(예: 10 = 4+3+3, 11 = 4+4+3, 13 = 4+3+3+3).
 */
function runSpan(count: number, k: number): string {
  const tail = [0, 9, 6, 3][count % 4] ?? 0;
  if (count < tail) return "md:col-span-4";
  return k >= count - tail ? "md:col-span-4" : "md:col-span-3";
}

/** 줄지어 놓는 사진 하나의 자리. sizes 는 next/image 에 넘길 크기. */
type Slot = { place: string; sizes: string };

const SMALL_SIZES = "(min-width: 768px) 25vw, 50vw";

/**
 * 줄지어 놓는 사진 count 장의 자리들. mobileSingles 는 휴대폰에서 이 앞에 놓인 한 칸짜리 사진 수다.
 * 휴대폰 쉼표는 두 칸을 다 쓰는데, 앞의 한 칸짜리 사진이 홀수면 빈칸이 생기므로 그때는 작은 사진으로 둔다.
 */
function restLayout(count: number, mobileSingles: number): Slot[] {
  const slots: Slot[] = [];
  let singles = mobileSingles;
  let right = false;
  const small = (place: string, sizes = SMALL_SIZES) => {
    singles += 1;
    slots.push({ place: `${MOBILE_SMALL} ${place}`, sizes });
  };
  for (const part of commaPlan(count)) {
    if ("run" in part) {
      for (let k = 0; k < part.run; k += 1) small(`md:aspect-[3/4] ${runSpan(part.run, k)}`);
      continue;
    }
    const six = part.unit === 5;
    const side = six ? "md:col-span-3 md:aspect-auto md:h-full" : "md:col-span-4 md:aspect-auto md:h-full";
    const sideSizes = six ? SMALL_SIZES : "(min-width: 768px) 33vw, 50vw";
    const comma = () => {
      const wide = singles % 2 === 0;
      const span = six ? "md:col-span-6" : "md:col-span-8";
      const start = right ? (six ? "md:col-start-7" : "md:col-start-5") : "md:col-start-1";
      const place = `${span} ${start} md:row-span-2 md:aspect-[4/5]`;
      const sizes = six ? "(min-width: 768px) 50vw" : "(min-width: 768px) 66vw";
      if (wide) slots.push({ place: `col-span-2 aspect-[4/5] ${place}`, sizes: `${sizes}, 100vw` });
      else small(place, `${sizes}, 50vw`);
    };
    // 오른쪽 쉼표는 왼쪽 칸의 첫 줄 사진들 뒤에 둬야 격자가 차례대로 채운다.
    const before = right ? (six ? 2 : 1) : 0;
    for (let k = 0; k < before; k += 1) small(side, sideSizes);
    comma();
    for (let k = before; k < part.unit - 1; k += 1) small(side, sideSizes);
    right = !right;
  }
  return slots;
}

function itemClass(spread: Spread, i: number): string {
  if (i === 0) return `col-span-2 aspect-[4/5] ${special[spread][0] ?? ""}`;
  return special[spread][i] ?? "";
}

function sizesOf(spread: Spread, i: number): string {
  if (i === 0) return spread === "strip" ? "(min-width: 768px) 25vw, 100vw" : "(min-width: 768px) 55vw, 100vw";
  return "(min-width: 768px) 40vw, 50vw";
}

/** 펼침면의 사진마다 자리와 크기. 앞의 특별한 몇 장(featuredCount) 뒤는 줄지어 놓는 사진(restLayout)이다. */
function slotsOf(spread: Spread, count: number): Slot[] {
  const slots = baseSlots(spread, count);
  // 휴대폰 두 칸 줄에서 한 칸짜리 사진이 홀수면 마지막 줄이 비므로, 마지막 사진을 휴대폰에서만 크게(4:5) 놓는다.
  const singles = slots.filter((slot) => !slot.place.startsWith("col-span-2")).length;
  const last = slots.at(-1);
  if (singles % 2 === 1 && last && last.place.startsWith(MOBILE_SMALL)) {
    slots[slots.length - 1] = {
      place: `col-span-2 aspect-[4/5] ${last.place.slice(MOBILE_SMALL.length)}`,
      sizes: last.sizes.replace(/50vw$/, "100vw"),
    };
  }
  return slots;
}

/** 휴대폰 마지막 줄을 맞추기 전의 자리들. */
function baseSlots(spread: Spread, count: number): Slot[] {
  if (spread === "strip") {
    // strip: 한 줄로 놓고 하나 걸러 하나씩 내린다. 첫 사진도 줄의 한 칸이다(휴대폰은 크게).
    return Array.from({ length: count }, (_, i) => ({
      place: `${i === 0 ? "col-span-2 aspect-[4/5]" : MOBILE_SMALL} md:col-span-3 md:aspect-[3/4] ${i % 2 === 1 ? "md:mt-12" : ""}`,
      sizes: i === 0 ? "(min-width: 768px) 25vw, 100vw" : SMALL_SIZES,
    }));
  }
  const featured = Math.min(featuredCount[spread], count);
  const head = Array.from({ length: featured }, (_, i) => ({ place: itemClass(spread, i), sizes: sizesOf(spread, i) }));
  // 휴대폰에서 첫 사진은 두 칸, 나머지 특별한 사진은 한 칸씩이다.
  return [...head, ...restLayout(count - featured, Math.max(0, featured - 1))];
}

/**
 * 사진첩의 펼침면들(주제별은 장면, 나이별은 나이 묶음). 사진을 누르면 PhotoViewer 가 크게 보여준다.
 * 제목 옆에는 찍은 해("2015–2016")를 작게 둔다. 계산은 서버(MomentsView)에서 해서 넘긴다.
 * 장면으로 내려갈 때(#id) 제목이 위에 붙은 칩 줄(sceneBar 면 지금 장면 줄까지)에 가리지 않게 scroll-mt 를 둔다.
 * 크게 보기의 장면 이름 자리에는 펼침면 제목(장면 이름, 나이별은 "세~다섯 살")이 나온다.
 */
export function SceneSpreads({ scenes, sceneBar = false }: { scenes: SpreadSection[]; sceneBar?: boolean }) {
  const [expanded, setExpanded] = useState<string[]>([]);

  return (
    <div className="space-y-20 sm:space-y-28">
      {scenes.map((scene, index) => {
        const spread = pickSpread(scene, index);
        const slots = slotsOf(spread, scene.photos.length);
        const isExpanded = expanded.includes(scene.id);
        const hiddenCount = scene.photos.length - MOBILE_VISIBLE;
        const folded = hiddenCount >= MIN_HIDDEN && !isExpanded;

        return (
          <section
            key={scene.id}
            id={scene.id}
            aria-labelledby={`scene-${scene.id}`}
            className={`grid ${sceneBar ? "scroll-mt-[8.5rem] md:scroll-mt-52" : "scroll-mt-[5.5rem] md:scroll-mt-40"} grid-cols-2 gap-3 sm:gap-4 md:grid-cols-12 md:gap-6`}
          >
            <div className={`col-span-2 md:mb-0 ${heading[spread]}`}>
              <div className="flex flex-wrap items-baseline gap-x-3">
                <h2 id={`scene-${scene.id}`} className="text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                  {scene.title}
                </h2>
                {scene.years ? (
                  <p className="font-serif text-base lining-nums text-shade">
                    <span className="sr-only">찍은 해 </span>
                    {scene.years}
                  </p>
                ) : null}
              </div>
              {scene.note ? <p className="mt-1 max-w-sm break-keep text-shade md:mt-2">{scene.note}</p> : null}
            </div>

            {scene.photos.map((item, i) => {
              const collapsed = folded && i >= MOBILE_VISIBLE;
              return (
                <PhotoButton
                  key={item.src}
                  photo={{ ...item, scene: scene.title }}
                  sizes={slots[i].sizes}
                  className={`${slots[i].place} ${collapsed ? "hidden md:block" : ""}`}
                />
              );
            })}

            {/* 장면 이름은 바로 위 제목에 있으니 화면에는 짧게, 읽어 주는 기기에는 장면 이름까지. */}
            {folded ? (
              <button
                type="button"
                onClick={() => setExpanded((ids) => [...ids, scene.id])}
                aria-expanded={false}
                aria-label={`${scene.title} 사진 ${hiddenCount}장 더 보기`}
                className="col-span-2 mt-1 flex min-h-12 items-center justify-center gap-2 rounded-[3px] border border-apricot text-lg font-semibold text-ink transition-colors hover:border-shade md:hidden"
              >
                <span>
                  사진 <span className="font-serif lining-nums">{hiddenCount}</span>장 더 보기
                </span>
                <span aria-hidden="true">↓</span>
              </button>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}
