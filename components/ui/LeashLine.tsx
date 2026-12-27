/** 차돌이의 리드줄을 닮은 손그림 선. 함께한 날 숫자 밑과 소개의 자라 온 모습 막대에만 쓴다. */
export function LeashLine({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 24"
      preserveAspectRatio="none"
      aria-hidden="true"
      fill="none"
      className={`h-[18px] w-full text-moss ${className}`}
    >
      <path
        d="M3 14C70 4 130 6 200 12S330 22 410 13 540 5 597 11"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
