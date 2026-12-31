"use client";

import type { CSSProperties } from "react";
import { useSyncExternalStore } from "react";
import { isWinterSeason } from "@/lib/date";

const subscribe = () => () => {};

const SNOW = "#FBFCFD";

/**
 * 내리는 눈. 렌더마다 달라지지 않게 값을 고정해 둔다.
 * left: 가로 위치(%), size: 지름(px), duration·delay: 초, drift: 옆으로 흐르는 거리(px)
 */
type Flake = { left: number; size: number; duration: number; delay: number; drift: number };

const flakes: Flake[] = [
  { left: 7, size: 6, duration: 5.4, delay: 0.2, drift: 8 },
  { left: 16, size: 8, duration: 4.8, delay: 1.5, drift: -6 },
  { left: 25, size: 5, duration: 6.0, delay: 0.7, drift: 6 },
  { left: 34, size: 7, duration: 5.0, delay: 2.3, drift: -8 },
  { left: 43, size: 6, duration: 5.6, delay: 0, drift: 6 },
  { left: 52, size: 8, duration: 4.6, delay: 1.1, drift: -6 },
  { left: 61, size: 5, duration: 6.2, delay: 2.0, drift: 8 },
  { left: 70, size: 7, duration: 5.2, delay: 0.4, drift: -6 },
  { left: 79, size: 6, duration: 5.8, delay: 1.8, drift: 6 },
  { left: 88, size: 8, duration: 4.9, delay: 0.9, drift: -8 },
  { left: 95, size: 5, duration: 6.1, delay: 2.6, drift: 6 },
  { left: 20, size: 6, duration: 5.3, delay: 3.0, drift: 6 },
  { left: 57, size: 7, duration: 5.0, delay: 3.3, drift: -6 },
  { left: 83, size: 6, duration: 5.5, delay: 3.6, drift: 8 },
];

/**
 * 머리 위에 쌓인 눈(원본 사진 좌표 1200×1600). 밑자락이 부드럽게 옅어지는 투명한 그림이라 털 위에 살포시 얹혀 보인다.
 * 그림과 자리는 scripts/snow-on-fur.mjs 의 box 와 같다.
 */
const piles = [
  { name: "left-ear", x: 250, y: 80, width: 190, height: 120, delay: 2.4 },
  { name: "right-ear", x: 840, y: 80, width: 190, height: 120, delay: 2.7 },
  { name: "crown", x: 510, y: 160, width: 250, height: 140, delay: 3 },
];

/**
 * 겨울에만 표지 사진 칸 안에 눈이 한 번 내리고, 차돌이 머리 위에 눈이 쌓인 채 남는다.
 * 새해 첫날 하루는 복주머니(LuckyPouches)가 대신하므로 눈을 모두 감춘다.
 * 정적 페이지라 서버에서는 아무것도 그리지 않고, 브라우저에서 오늘 날짜로 겨울인지 판단한다.
 * 사진 칸(object-cover object-top 으로 채운 사진)과 같은 크기의 relative 부모 안에 넣는다. 칸 비율이 무엇이든 위치가 맞는다.
 */
export function WinterSnow() {
  const winter = useSyncExternalStore(subscribe, () => isWinterSeason(), () => false);
  if (!winter) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden new-year:hidden"
    >
      {/* 내리는 눈: 바깥은 아래로 떨어지고, 안쪽은 좌우로 살랑인다. 움직임 줄이기 설정이면 내리지 않는다. */}
      {flakes.map((flake, i) => (
        <div
          key={i}
          className="absolute top-0 h-full motion-reduce:hidden motion-safe:animate-snow-fall"
          style={
            {
              left: `${flake.left}%`,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              "--snow-drift": `${flake.drift}px`,
            } as CSSProperties
          }
        >
          <span
            className="absolute bottom-full block rounded-full motion-safe:animate-snow-sway"
            style={
              {
                width: flake.size,
                height: flake.size,
                backgroundColor: SNOW,
                animationDuration: `${1.8 + (i % 3) * 0.3}s`,
                animationDelay: `${flake.delay}s`,
                "--snow-sway": "4px",
              } as CSSProperties
            }
          />
        </div>
      ))}

      {/* 원본 사진(1200×1600)과 같은 좌표의 레이어. slice 는 사진의 object-cover object-top 과 같은 방식으로 잘려서 칸 비율이 달라도 위치가 맞는다. */}
      <svg viewBox="0 0 1200 1600" preserveAspectRatio="xMidYMin slice" className="absolute inset-0 h-full w-full">
        {/* 쌓인 눈: 귀 끝 → 정수리 순서로 눈 밑자락(그림 높이의 55%쯤)은 그대로 두고 위로만 소복해진다. */}
        {piles.map(({ name, delay, ...box }) => (
          <image
            key={name}
            href={`/images/snow/${name}.webp`}
            {...box}
            className="origin-[50%_55%] [transform-box:fill-box] motion-safe:animate-snow-pile"
            style={{ animationDelay: `${delay}s` }}
          />
        ))}
      </svg>
    </div>
  );
}
