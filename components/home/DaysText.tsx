"use client";

import { useTodayValue } from "@/components/home/useTodayValue";
import { getDaysTogether } from "@/lib/date";

/** 함께한 일수(숫자, "4,516"). serverDays 는 서버에서 미리 계산한 값이고, 브라우저에서 오늘 날짜로 다시 맞춘다. */
export function DaysText({ serverDays }: { serverDays: number }) {
  const days = useTodayValue(getDaysTogether, serverDays);
  return <>{days.toLocaleString("ko-KR")}</>;
}
