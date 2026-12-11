"use client";

import { useState } from "react";
import { useTodayValue } from "@/components/home/useTodayValue";
import { CountUp } from "@/components/ui/CountUp";
import { LeashLine } from "@/components/ui/LeashLine";
import { getDaysTogether } from "@/lib/date";

/**
 * /about 비포·애프터 아래 "함께 걸어 온 N일". 처음 사진에서 지금 사진까지 리드줄(moss)로 잇는다.
 * 홈 DAYS 와 같은 차례: 화면에 들어오면 숫자가 0 부터 세어 올라가고(CountUp), 다 세면 리드줄이 왼쪽부터 그려진다.
 * 세지 않는 경우(움직임 줄이기, 처음부터 화면 안, 자바스크립트 전)에는 선이 처음부터 보인다.
 */
export function WalkedDays({ serverDays }: { serverDays: number }) {
  const days = useTodayValue(getDaysTogether, serverDays);
  const [line, setLine] = useState<"shown" | "hidden" | "draw">("shown");

  return (
    <div>
      <LeashLine draw={line} className="w-full text-moss" />
      <p className="mt-5 text-center text-xl font-medium text-ink sm:text-2xl">
        함께 걸어 온{" "}
        <CountUp
          value={days}
          onStart={() => setLine("hidden")}
          onDone={() => setLine("draw")}
          className="font-serif text-[clamp(2.75rem,6vw,4rem)] font-light lining-nums tabular-nums leading-none tracking-[-0.02em]"
        />
        일
      </p>
    </div>
  );
}
