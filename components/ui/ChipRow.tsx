"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ChipRowProps = {
  /** 지금 고른 칩의 주소. 바뀔 때마다 그 칩이 보이는 자리로 옮긴다. */
  current: string;
  children: ReactNode;
  className?: string;
};

/**
 * 칩 목록(ul). 늘 한 줄로 두고 넘치면 옆으로 넘긴다(고정된 칩 줄이 두꺼워지지 않게). 휴대폰은 스크롤바를 숨기고, 데스크톱은 마우스로도 넘기게 얇은 스크롤바를 보인다.
 * 휴대폰에서 고른 칩이 화면 밖에 있으면 가운데로 옮긴다. 움직임 없이 바로 옮기므로 움직임 줄이기 설정과도 맞다.
 */
export function ChipRow({ current, children, className = "" }: ChipRowProps) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const row = ref.current;
    const chip = row?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!row || !chip || row.scrollWidth <= row.clientWidth) return;
    row.scrollLeft = chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2;
  }, [current]);

  return (
    <ul
      ref={ref}
      className={`relative flex gap-2 overflow-x-auto [scrollbar-width:none] max-md:[&::-webkit-scrollbar]:hidden md:[scrollbar-width:thin] ${className}`}
    >
      {children}
    </ul>
  );
}
