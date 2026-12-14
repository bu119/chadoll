"use client";

import { useState } from "react";
import { useTodayValue } from "@/components/home/useTodayValue";
import { CountUp } from "@/components/ui/CountUp";
import { LeashLine } from "@/components/ui/LeashLine";
import { MoreLink } from "@/components/ui/MoreLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getAge, getDaysTogether } from "@/lib/date";

/**
 * 함께한 날. 라벨·제목(h2)은 ABOUT·MOMENTS 와 같은 틀이고, 그 아래 큰 숫자가 주인공이다.
 * 숫자가 0 부터 세어 올라간 뒤 리드줄(moss)이 왼쪽부터 그려진다.
 * 세지 않는 경우(움직임 줄이기, 처음부터 화면 안, 자바스크립트 전)에는 선이 처음부터 보인다.
 * 숫자 밑에는 오늘 날짜로 계산한 나이 한 줄(HELLO 태그라인처럼 shade).
 * 이야기 글은 HELLO 소개 글과 같은 본문(20px, 줄간격 1.75). 데스크톱은 오른쪽에 두고 마지막 줄을 나이 줄 끝에 맞춘다.
 */
export function DaysCounter({ serverDays, serverAge }: { serverDays: number; serverAge: number }) {
  const days = useTodayValue(getDaysTogether, serverDays);
  const age = useTodayValue(getAge, serverAge);
  const [line, setLine] = useState<"shown" | "hidden" | "draw">("shown");

  return (
    <section id="days" aria-labelledby="days-title" className="scroll-mt-[var(--anchor-top)] bg-honey px-5 py-section sm:px-8 md:py-section-lg">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel no={3} className="mb-5">
            DAYS
          </SectionLabel>
          <h2 id="days-title" className="break-keep text-3xl font-bold leading-tight tracking-[-0.02em] text-ink sm:text-4xl">
            차돌이와 함께한 지
          </h2>
        </Reveal>
        <div className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-8">
          {/* 리드줄 선은 "4,516일" 너비에 딱 맞춘다. */}
          <Reveal order={1} className="mt-4 w-fit lg:col-span-8">
            <p className="leading-none text-ink">
              {/* 화면 폭의 절반 가까이. 화면에 들어오면 0 부터 세어 올라간다(CountUp). */}
              <CountUp
                value={days}
                onStart={() => setLine("hidden")}
                onDone={() => setLine("draw")}
                className="font-serif text-[clamp(6rem,26vw,14rem)] font-light lining-nums tabular-nums leading-[0.95] tracking-[-0.02em]"
              />
              <span className="ml-2 text-3xl font-semibold sm:text-4xl lg:text-5xl">일</span>
            </p>
            <LeashLine draw={line} className="mt-2 w-full text-moss" />
            <p className="mt-4 text-xl font-medium text-shade sm:text-2xl">차돌이는 올해 {age}살이에요.</p>
          </Reveal>
          <Reveal order={2} className="mt-10 lg:col-span-4 lg:mt-0">
            <p className="max-w-[30ch] break-keep text-xl leading-[1.75] text-ink">
              {/* 휴대폰에서도 어색하게 끊기지 않게 세 줄로 나눈다. */}
              2014년 7월 24일,{" "}
              <span className="block">작은 솜뭉치가 우리 집에 왔어요.</span>
              <span className="block">그날부터 매일이 행복이에요.</span>
            </p>
            {/* 그동안 자라 온 모습은 /about 의 마지막 장에 있다. */}
            <MoreLink href="/about#timeline" className="mt-6">
              한 살 한 살 자라 온 모습 보러 가기
            </MoreLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
