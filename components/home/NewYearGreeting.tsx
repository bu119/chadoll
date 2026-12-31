"use client";

import { useTodayValue } from "@/components/home/useTodayValue";
import { isNewYearsDay } from "@/lib/date";
import { site } from "@/lib/site";

/** 새해 첫날(한국 날짜) 하루만 보이는 인사. serverShow 는 서버에서 미리 계산한 값이고, 브라우저에서 오늘 날짜로 다시 맞춘다. */
export function NewYearGreeting({ serverShow, className }: { serverShow: boolean; className?: string }) {
  const show = useTodayValue(isNewYearsDay, serverShow);
  if (!show) return null;
  // data-new-year 는 표지가 이날만 여백과 사진 아래 어두운 자리를 맞추는 표시다.
  return (
    <p data-new-year className={className}>
      {site.newYearGreeting}
    </p>
  );
}
