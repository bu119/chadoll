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

/** 한 장 넘기는 시간. 사진은 0.25초 동안 겹쳐 바뀌어(한 장보다 짧게 해 매 장이 잠깐 또렷이 선다), 끝의 세 장은 천천히 넘겨 지금 사진에 내려앉는다. */
const STEP_MS = 400;
const LAST_STEPS_MS = [600, 800, 1000];

const format = (value: number) => value.toLocaleString("ko-KR");
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * /about "솜뭉치에서 신사로" 맨 위. 나이별 대표 사진이 큰 칸 하나에서 생후 3개월부터 지금까지 삭삭 넘어가고,
 * 사진 바로 아래 리드줄이 2014 에서 2026 쪽으로 사진과 함께 자라고(시간 막대), 그 아래 나이·함께한 날이 같이 바뀐다.
 * - 서버 HTML은 마지막 장(지금)과 오늘 숫자라 JS가 없어도 맞게 보인다.
 * - 화면에 반쯤 들어오면 한 번 넘긴다. 처음 열 때 이미 화면 안이면 자동으로 넘기지 않는다(다시 보기로는 넘긴다).
 * - 움직임 줄이기 설정이면 넘기지 않고 다시 보기 단추도 숨긴다. 사진은 opacity, 리드줄은 transform 만 바꾼다.
 * - 바뀌는 글자는 화면 읽기 프로그램에 숨기고 지금의 문장만 읽어 준다.
 */
export function GrowingUp({ frames, serverDays }: { frames: GrowthFrame[]; serverDays: number }) {
  const lastIndex = frames.length - 1;
  const today = useTodayValue(getDaysTogether, serverDays);
  const [index, setIndex] = useState(lastIndex);
  const box = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  const stop = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };

  const rewind = () => {
    stop();
    setIndex(0);
  };

  const play = () => {
    rewind();
    let delay = 0;
    for (let next = 1; next <= lastIndex; next += 1) {
      const fromEnd = lastIndex - next;
      delay += fromEnd < LAST_STEPS_MS.length ? (LAST_STEPS_MS[LAST_STEPS_MS.length - 1 - fromEnd] ?? STEP_MS) : STEP_MS;
      timers.current.push(window.setTimeout(() => setIndex(next), delay));
    }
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

  // 리드줄이 자란 만큼(0~1). 첫 장에서도 조금은 보이게 한다.
  const progress = lastIndex > 0 ? 0.04 + (0.96 * index) / lastIndex : 1;
  const hide = `${((1 - progress) * 100).toFixed(2)}%`;
  const first = frames[0] ?? last;

  return (
    <div ref={box} className="mx-auto max-w-md">
      <Link
        href={frame.href}
        aria-label={`${last.year}년 ${last.age.prefix ?? ""}${last.age.n}${last.age.unit} 무렵 사진 더 보기`}
        className="block [&_img]:[transition:transform_500ms_ease-out,opacity_250ms_ease-in-out] motion-safe:[&:hover_img]:scale-[1.02]"
      >
        <div className={`relative aspect-[3/4] ${photoShape}`}>
          {frames.map((item, i) => (
            <Image
              key={item.photo.id}
              src={item.photo.src}
              alt={i === lastIndex ? item.photo.alt : ""}
              aria-hidden={i === lastIndex ? undefined : true}
              fill
              sizes="(min-width: 480px) 448px, 100vw"
              className={`${item.photo.focus === "top" ? "object-cover object-top" : "object-cover"} ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </Link>

      {/* 시간 막대: 바깥 감싸개를 왼쪽으로 밀고 안쪽을 반대로 밀어, 선은 제자리에 둔 채 왼쪽부터 드러낸다(LeashLine 과 같은 방법). */}
      <div aria-hidden="true" className="mt-6 overflow-hidden">
        <div
          className="overflow-hidden transition-transform duration-[250ms] ease-out"
          style={{ transform: `translateX(-${hide})` }}
        >
          <div className="transition-transform duration-[250ms] ease-out" style={{ transform: `translateX(${hide})` }}>
            <LeashLine className="w-full text-moss" />
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="mt-2 flex justify-between font-serif text-base tracking-[0.06em] text-shade lining-nums">
        <span>{first.year}</span>
        <span>{last.year}</span>
      </div>

      <div aria-hidden="true" className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <p className="whitespace-nowrap text-2xl font-bold text-ink sm:text-3xl">
          {index === lastIndex ? "지금 " : null}
          {frame.age.prefix}
          <span className="font-serif lining-nums tabular-nums">{frame.age.n}</span>
          {frame.age.unit}
        </p>
        <p className="whitespace-nowrap text-lg text-shade sm:text-xl">
          함께한 지{" "}
          <span className="font-serif text-3xl text-ink lining-nums tabular-nums sm:text-4xl">{format(days)}</span>
          <span className="text-ink">일</span>
        </p>
      </div>
      <p className="sr-only">
        {last.year}년 지금 {last.age.n}
        {last.age.unit}, 함께한 지 {format(today)}일
      </p>

      <div className="mt-2 flex justify-end motion-reduce:hidden">
        <button
          type="button"
          onClick={play}
          className="inline-flex min-h-12 items-center gap-1.5 text-base text-shade transition-colors hover:text-ink"
        >
          <span aria-hidden="true">↻</span>
          다시 보기
        </button>
      </div>
    </div>
  );
}
