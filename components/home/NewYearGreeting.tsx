"use client";

import type { CSSProperties } from "react";
import { useTodayValue } from "@/components/home/useTodayValue";
import { isNewYearsDay } from "@/lib/date";
import { site } from "@/lib/site";

/**
 * 새해 첫날(한국 날짜) 하루만 보이는 인사. 한 글자씩 내려앉는다.
 * serverShow 는 서버에서 미리 계산한 값이고, 브라우저에서 오늘 날짜로 다시 맞춘다.
 * data-new-year 가 있으면 표지의 나머지(사진 높이, 산책 그림의 세배)도 새해 모습이 된다(globals.css 의 new-year).
 */
export function NewYearGreeting({ serverShow, className }: { serverShow: boolean; className?: string }) {
  const show = useTodayValue(isNewYearsDay, serverShow);
  if (!show) return null;

  return (
    <p data-new-year className={className}>
      <span className="sr-only">{site.newYearGreeting}</span>
      <span aria-hidden="true" className="whitespace-pre">
        {[...site.newYearGreeting].map((letter, i) => (
          <span key={i} className="inline-block motion-safe:animate-greet" style={{ animationDelay: `${300 + i * 80}ms` }}>
            {letter}
          </span>
        ))}
      </span>
    </p>
  );
}

/** left: 가로 위치(%), size: 폭(px), duration·delay: 초, tilt: 기울기(도). 얼굴 한가운데는 비켜 간다. */
const pouches = [
  { left: 8, size: 50, duration: 4.6, delay: 0.3, tilt: -10, look: "moss" },
  { left: 78, size: 58, duration: 5, delay: 0.7, tilt: 8, look: "honey" },
  { left: 17, size: 44, duration: 5.4, delay: 1.5, tilt: 12, look: "apricot" },
  { left: 83, size: 44, duration: 4.8, delay: 2.1, tilt: -8, look: "moss" },
  { left: 2, size: 46, duration: 5.2, delay: 2.7, tilt: 6, look: "honey" },
  { left: 70, size: 48, duration: 5, delay: 3.1, tilt: -12, look: "moss" },
  { left: 14, size: 54, duration: 4.8, delay: 3.8, tilt: 8, look: "apricot" },
] as const;

const fill = { moss: "fill-moss", honey: "fill-honey", apricot: "fill-apricot" };
const ribbon = { moss: "stroke-paper", honey: "stroke-moss", apricot: "stroke-paper" };
const letter = { moss: "fill-paper", honey: "fill-ink", apricot: "fill-ink" };

/** 새해 첫날 표지 사진 위로 눈 대신 "복"을 새긴 복주머니가 한 번 내린다. 움직임 줄이기 설정이면 내리지 않는다. */
export function LuckyPouches({ serverShow }: { serverShow: boolean }) {
  const show = useTodayValue(isNewYearsDay, serverShow);
  if (!show) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden">
      {pouches.map(({ left, size, duration, delay, tilt, look }) => (
        <div
          key={left}
          className="absolute top-0 h-full animate-snow-fall"
          style={{ left: `${left}%`, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
        >
          <span
            className="absolute bottom-full block animate-snow-sway"
            style={{ "--snow-sway": "9px", animationDelay: `${delay}s` } as CSSProperties}
          >
            <svg
              viewBox="0 0 40 44"
              width={size}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`stroke-ink ${fill[look]}`}
              style={{ rotate: `${tilt}deg` }}
            >
              {/* 주름 잡힌 입구, 둥근 주머니, 묶은 끈, 복 글자 */}
              <path d="M14 14C11 10 9 6 9.5 2.5l5 2.5L20 2l5.5 3 5-2.5C31 6 29 10 26 14Z" />
              <path d="M14 14C6 18 2.5 25 3 32c.5 7 6 10 17 10s16.5-3 17-10c.5-7-3-14-11-18Z" />
              <path d="M17 6.5l1 5M23 6.5l-1 5" fill="none" strokeWidth="1.3" />
              <path d="M13 14.2h14" className={ribbon[look]} strokeWidth="2.6" />
              <text
                x="20"
                y="35.5"
                textAnchor="middle"
                stroke="none"
                className={`text-[19px] font-bold ${letter[look]}`}
              >
                복
              </text>
            </svg>
          </span>
        </div>
      ))}
    </div>
  );
}
