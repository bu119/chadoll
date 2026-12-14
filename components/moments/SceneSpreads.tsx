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
 * 휴대폰은 공통: 첫 사진은 크게(4:5), 나머지는 두 장씩 정사각형.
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
  snack: "pair",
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
    "aspect-square md:col-span-5 md:aspect-auto md:h-full",
    "aspect-square md:col-span-5 md:aspect-auto md:h-full",
  ],
  // 두 장을 엇갈려서
  pair: ["md:col-span-5 md:aspect-[3/4]", "md:col-span-5 md:col-start-8 md:mt-24 aspect-square md:aspect-[3/4]"],
  // 글 옆에 큰 사진 하나, 작은 사진 하나를 아래 맞춰서
  text: ["md:col-span-5 md:aspect-[4/5]", "md:col-span-4 md:self-end aspect-square md:aspect-[3/4]"],
  strip: [],
  // 한 장뿐이면 글 옆에 보통 크기로
  single: ["md:col-span-4 md:col-start-6 md:aspect-[3/4]"],
};

/**
 * 줄지어 놓는 사진의 너비: 한 줄에 넉 장(3칸씩)을 놓고, 넉 장씩 딱 나뉘지 않으면 끝의 몇 줄을 석 장(4칸씩)으로 바꿔
 * 마지막 줄에 빈칸이 남지 않게 한다. 남는 장이 1·2·3이면 끝 9·6·3장을 석 장씩(예: 10 = 4+3+3, 11 = 4+4+3, 13 = 4+3+3+3).
 * 그만큼 장수가 없으면(5·6 …) 모두 석 장씩. count 는 줄지어 놓는 사진 수, k 는 그중 몇 번째(0부터)인지.
 */
function restSpan(count: number, k: number): string {
  const tail = [0, 9, 6, 3][count % 4] ?? 0;
  if (count < tail) return "md:col-span-4";
  return k >= count - tail ? "md:col-span-4" : "md:col-span-3";
}

function itemClass(spread: Spread, i: number, restCount: number): string {
  if (i === 0) return `col-span-2 aspect-[4/5] ${special[spread][0] ?? ""}`;
  const fixed = special[spread][i];
  if (fixed) return fixed;
  // strip: 한 줄로 놓고 하나 걸러 하나씩 내린다.
  if (spread === "strip") return `aspect-square md:aspect-[3/4] ${restSpan(restCount, i)} ${i % 2 === 1 ? "md:mt-12" : ""}`;
  return `aspect-square ${restSpan(restCount, i - featuredCount[spread])}`;
}

function sizesOf(spread: Spread, i: number): string {
  if (i === 0) return spread === "strip" ? "(min-width: 768px) 25vw, 100vw" : "(min-width: 768px) 55vw, 100vw";
  if (i < featuredCount[spread]) return "(min-width: 768px) 40vw, 50vw";
  return "(min-width: 768px) 25vw, 50vw";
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
        // strip 은 첫 사진도 줄의 한 칸이다.
        const restCount = spread === "strip" ? scene.photos.length : scene.photos.length - featuredCount[spread];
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
              const place =
                spread === "strip" && i === 0
                  ? `col-span-2 aspect-[4/5] md:aspect-[3/4] ${restSpan(restCount, 0)}`
                  : itemClass(spread, i, restCount);
              return (
                <PhotoButton
                  key={item.src}
                  photo={{ ...item, scene: scene.title }}
                  sizes={sizesOf(spread, i)}
                  className={`${place} ${collapsed ? "hidden md:block" : ""}`}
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
