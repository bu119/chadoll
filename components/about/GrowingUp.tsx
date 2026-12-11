"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useTodayValue } from "@/components/home/useTodayValue";
import { LeashLine } from "@/components/ui/LeashLine";
import { photoShape } from "@/components/ui/Photo";
import { getDaysTogether } from "@/lib/date";
import type { Photo } from "@/lib/gallery";

/** 넘겨보기 한 장: 사진, 그 나이 사진첩 주소, "2014 · 생후 3개월", 그때 함께한 날 */
export type GrowthFrame = {
  photo: Photo;
  href: string;
  year: number;
  age: { prefix?: string; n: number; unit: string };
  days: number;
};

/** 한 장 넘기는 시간. 사진은 0.3초 동안 겹쳐 바뀌고, 끝의 세 장은 천천히 넘겨 지금 사진에 내려앉는다. */
const STEP_MS = 260;
const LAST_STEPS_MS = [380, 500, 650];

const format = (value: number) => value.toLocaleString("ko-KR");
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * /about "솜뭉치에서 신사로" 맨 위. 나이별 대표 사진이 큰 칸 하나에서 생후 3개월부터 지금까지 삭삭 넘어가고,
 * 옆의 연도·나이·함께한 날이 함께 바뀐다. 지금 사진에서 멈추면 리드줄이 왼쪽부터 그려진다.
 * - 서버 HTML은 마지막 장(지금)과 오늘 숫자라 JS가 없어도 맞게 보인다.
 * - 화면에 반쯤 들어오면 한 번 넘긴다. 처음 열 때 이미 화면 안이면 자동으로 넘기지 않는다(다시 보기로는 넘긴다).
 * - 움직임 줄이기 설정이면 넘기지 않고 "처음부터 다시 보기" 단추도 숨긴다. 사진은 opacity 만 바꾼다.
 * - 바뀌는 글자는 화면 읽기 프로그램에 숨기고 지금의 문장만 읽어 준다.
 */
export function GrowingUp({ frames, serverDays }: { frames: GrowthFrame[]; serverDays: number }) {
  const lastIndex = frames.length - 1;
  const today = useTodayValue(getDaysTogether, serverDays);
  const [index, setIndex] = useState(lastIndex);
  const [line, setLine] = useState<"shown" | "hidden" | "draw">("shown");
  const box = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  const stop = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };

  const rewind = () => {
    stop();
    setIndex(0);
    setLine("hidden");
  };

  const play = () => {
    rewind();
    let delay = 0;
    for (let next = 1; next <= lastIndex; next += 1) {
      const fromEnd = lastIndex - next;
      delay += fromEnd < LAST_STEPS_MS.length ? (LAST_STEPS_MS[LAST_STEPS_MS.length - 1 - fromEnd] ?? STEP_MS) : STEP_MS;
      timers.current.push(window.setTimeout(() => setIndex(next), delay));
    }
    timers.current.push(window.setTimeout(() => setLine("draw"), delay + 350));
  };

  useEffect(() => {
    const element = box.current;
    if (!element || lastIndex < 1) return;
    if (reducedMotion()) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    // 보이기 전에 첫 장으로 돌려 두고, 화면에 들어오면 넘긴다.
    rewind();
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        play();
      },
      { threshold: 0.5 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      stop();
    };
    // 처음 한 번만 건다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const frame = frames[index] ?? frames[lastIndex];
  const last = frames[lastIndex];
  if (!frame || !last) return null;
  const days = index === lastIndex ? today : frame.days;

  return (
    <div ref={box} className="grid gap-8 md:grid-cols-12 md:gap-8">
      <Link
        href={frame.href}
        aria-label={`${last.year}년 ${last.age.prefix ?? ""}${last.age.n}${last.age.unit} 무렵 사진 더 보기`}
        className="block sm:max-w-md md:col-span-5 md:max-w-none [&_img]:[transition:transform_500ms_ease-out,opacity_300ms_ease-in-out] motion-safe:[&:hover_img]:scale-[1.02]"
      >
        <div className={`relative aspect-[3/4] ${photoShape}`}>
          {frames.map((item, i) => (
            <Image
              key={item.photo.id}
              src={item.photo.src}
              alt={i === lastIndex ? item.photo.alt : ""}
              aria-hidden={i === lastIndex ? undefined : true}
              fill
              sizes="(min-width: 768px) 40vw, (min-width: 640px) 448px, 100vw"
              className={`${item.photo.focus === "top" ? "object-cover object-top" : "object-cover"} ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </Link>

      <div className="md:col-span-5 md:col-start-7 md:self-center">
        <div aria-hidden="true">
          {/* 연도는 작은 라벨, 나이는 크게. 사진이 넘어갈 때 가장 먼저 눈에 들어오는 글자다. */}
          <p className="font-serif text-xl tracking-[0.08em] text-shade lining-nums tabular-nums sm:text-2xl">{frame.year}</p>
          <p className="mt-2 whitespace-nowrap text-4xl font-bold leading-tight text-ink sm:text-5xl">
            {index === lastIndex ? "지금 " : null}
            {frame.age.prefix}
            <span className="font-serif lining-nums tabular-nums">{frame.age.n}</span>
            {frame.age.unit}
          </p>
        </div>
        <LeashLine draw={line} className="my-8 w-full max-w-md text-moss" />
        <div aria-hidden="true">
          <p className="text-xl font-medium text-shade sm:text-2xl">함께한 지</p>
          <p className="mt-2 whitespace-nowrap leading-none text-ink">
            <span className="font-serif text-[clamp(3.25rem,7vw,5rem)] font-light lining-nums tabular-nums tracking-[-0.02em]">
              {format(days)}
            </span>
            <span className="ml-1 text-3xl font-semibold">일</span>
          </p>
        </div>
        <p className="sr-only">
          {last.year}년 지금 {last.age.n}
          {last.age.unit}, 함께한 지 {format(today)}일
        </p>
        {/* 맨 위로 단추와 같은 48px 동그라미. 테두리는 장식색 apricot, 올리면 shade. */}
        <button
          type="button"
          onClick={play}
          className="group mt-10 inline-flex min-h-12 items-center gap-3 text-lg text-ink motion-reduce:hidden"
        >
          <span
            aria-hidden="true"
            className="flex size-12 items-center justify-center rounded-full border border-apricot text-xl transition-colors group-hover:border-shade"
          >
            ↻
          </span>
          처음부터 다시 보기
        </button>
      </div>
    </div>
  );
}
