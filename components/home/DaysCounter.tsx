"use client";

import { useState } from "react";
import { useTodayValue } from "@/components/home/useTodayValue";
import { CountUp } from "@/components/ui/CountUp";
import { LeashLine } from "@/components/ui/LeashLine";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getAge, getDaysTogether } from "@/lib/date";

/**
 * 함께한 날. 숫자가 0 부터 세어 올라간 뒤 리드줄(moss)이 왼쪽부터 그려진다.
 * 세지 않는 경우(움직임 줄이기, 처음부터 화면 안, 자바스크립트 전)에는 선이 처음부터 보인다.
 * 숫자 밑에는 오늘 날짜로 계산한 나이 한 줄.
 */
export function DaysCounter({ serverDays, serverAge }: { serverDays: number; serverAge: number }) {
  const days = useTodayValue(getDaysTogether, serverDays);
  const age = useTodayValue(getAge, serverAge);
  const [line, setLine] = useState<"shown" | "hidden" | "draw">("shown");

  return (
    <section aria-label="차돌이와 함께한 날" className="bg-honey px-5 py-section sm:px-8 md:py-section-lg">
      <SectionLabel no={3} className="mx-auto mb-8 max-w-6xl md:mb-10">
        DAYS
      </SectionLabel>
      <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-12 lg:items-end lg:gap-8">
        {/* 리드줄 선은 "4,502일" 너비에 딱 맞춘다. */}
        <Reveal className="w-fit lg:col-span-8">
          <p className="text-xl font-semibold text-ink sm:text-2xl">차돌이와 함께한 지</p>
          <p className="mt-1 leading-none text-ink">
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
        <Reveal order={1} className="mt-6 lg:col-span-4 lg:mt-0">
          <p className="max-w-sm break-keep text-xl leading-relaxed text-ink lg:max-w-md xl:text-2xl">
            {/* 휴대폰에서도 어색하게 끊기지 않게 세 줄로 나눈다. */}
            2014년 7월 24일,{" "}
            <span className="block">작은 솜뭉치가 우리 집에 왔어요.</span>
            <span className="block">그날부터 매일이 행복이에요.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
