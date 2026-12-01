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

/** 쌓인 눈 밑자락의 그늘색. */
const SNOW_SHADE = "#D8DFE7";

/**
 * 머리 위에 쌓인 눈(원본 사진 좌표 1200×1600). 셋 다 이어진 한 덩어리로, 가운데가 두툼하고 양 끝이 얇다.
 * 털 윗선보다 조금 아래까지 내려 털 속에 묻힌 것처럼 보이게 하고, 테두리는 필터(snow-rough)로 살짝 흐트러뜨린다.
 */
const piles = [
  {
    // 왼쪽 귀 끝 (털 윗선 y 약 125)
    delay: 2.4,
    d: "M312 138 C316 127 326 119 340 117 C353 115 367 118 376 125 C381 129 383 134 382 138 C374 142 366 139 356 143 C346 145 336 141 326 144 C318 144 314 142 312 138 Z",
  },
  {
    // 오른쪽 귀 끝 (털 윗선 y 약 120)
    delay: 2.7,
    d: "M892 138 C896 127 906 119 920 116 C934 114 948 117 958 125 C962 129 963 134 962 138 C954 142 946 139 936 143 C926 145 916 141 906 144 C898 144 894 142 892 138 Z",
  },
  {
    // 두 귀 사이 정수리 (털 윗선 y 약 222)
    delay: 3,
    d: "M550 246 C555 232 565 222 580 218 C592 214 602 216 612 212 C624 204 642 201 657 204 C670 206 680 210 690 215 C702 219 711 232 713 246 C706 250 698 248 690 252 C680 254 672 250 662 254 C650 256 640 251 628 255 C616 257 606 252 594 254 C582 256 572 251 562 252 C556 252 553 250 550 246 Z",
  },
];

/**
 * 겨울에만 표지 사진 칸 안에 눈이 한 번 내리고, 차돌이 머리 위에 눈이 쌓인 채 남는다.
 * 정적 페이지라 서버에서는 아무것도 그리지 않고, 브라우저에서 오늘 날짜로 겨울인지 판단한다.
 * 부모(사진 래퍼)는 relative 여야 한다. 사진 칸과 같은 비율·모서리로 얹는다.
 */
export function WinterSnow() {
  const winter = useSyncExternalStore(subscribe, () => isWinterSeason(), () => false);
  if (!winter) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 aspect-[4/5] overflow-hidden rounded-[3px] md:aspect-[3/4]"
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

      {/* 원본 사진(1200×1600, 3:4)과 같은 좌표의 레이어.
          휴대폰 4:5 칸은 사진 위아래가 똑같이 잘리므로, 3:4 레이어를 세로 가운데에 두면 위치가 맞는다. */}
      <svg viewBox="0 0 1200 1600" className="absolute inset-x-0 top-1/2 aspect-[3/4] w-full -translate-y-1/2">
        <defs>
          {/* 쌓인 눈의 테두리를 잘게 흐트러뜨려 눈 알갱이처럼 보이게 한다. 가로로 더 촘촘해서 털 결과 어울린다. */}
          <filter id="snow-rough" x="-10%" y="-30%" width="120%" height="160%">
            <feTurbulence type="fractalNoise" baseFrequency="0.12 0.05" numOctaves={2} seed={3} />
            <feDisplacementMap in="SourceGraphic" scale={8} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        {/* 쌓인 눈: 귀 끝 → 정수리 순서로 아래에서부터 자란다. */}
        {piles.map((pile, i) => (
          <g
            key={i}
            className="origin-bottom [transform-box:fill-box] motion-safe:animate-snow-pile"
            style={{ animationDelay: `${pile.delay}s` }}
          >
            {/* 그늘색 덩어리 위에 흰 눈을 조금 올려 겹쳐서, 밑자락에만 그늘이 남게 한다. */}
            <g filter="url(#snow-rough)">
              <clipPath id={`snow-clip-${i}`}>
                <path d={pile.d} />
              </clipPath>
              <path d={pile.d} fill={SNOW_SHADE} />
              <g clipPath={`url(#snow-clip-${i})`}>
                <path d={pile.d} fill={SNOW} transform="translate(-1 -4)" />
              </g>
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
