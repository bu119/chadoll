/** 차돌이의 리드줄을 닮은 손그림 선. 홈 함께한 날 숫자 밑 한 곳에만 쓴다. 색은 포인트색 text-moss. */
export function LeashLine({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 18"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`h-4 ${className}`}
    >
      <path
        d="M4 10C28 3 50 15 82 8s52-5 84 2 46 2 70-4"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
