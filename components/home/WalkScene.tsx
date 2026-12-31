/**
 * 표지의 함께한 날 줄 위를 누나와 차돌이가 나란히 걷는 선 그림. 데스크톱에서 숫자 오른쪽 빈 자리에만 둔다.
 * 처음에 몇 걸음 걸어 들어와 멈추고 다시 움직이지 않는다. 움직임 줄이기 설정이면 처음부터 멈춰 있다.
 * 선은 ink, 리드줄은 moss. 다리와 꼬리만 따로 움직이고, 몸은 바탕색으로 채워 뒤의 선을 가린다.
 */
export function WalkScene({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 214 152"
      aria-hidden="true"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`stroke-ink motion-safe:animate-walk-in ${className}`}
    >
      {/* 누나 */}
      <g className="fill-paper">
        <Leg x={27} step="far" />
        <Leg x={33} step="near" />
        <path d="M25 37C18 48 15 74 11 101c11 4 27 4 38 0C48 78 45 54 38 37Z" />
        {/* 목도리 */}
        <path d="M23 34c4 4 12 5 17 1l1 6c-5 4-14 4-19 0Z" />
        {/* 얼굴과 단발머리 */}
        <path d="M31 8c8-1 12 5 12 11 2 2 2 4 0 5 0 6-4 10-10 10-8 0-13-6-13-13S24 9 31 8Z" />
        <path className="fill-ink" d="M33 6C21 3 12 12 14 23c0 6-2 9-4 11 6 3 14 2 17-2 1-5 1-9 0-13 6 0 11-3 13-7-1-3-4-5-7-6Z" />
        {/* 리드줄을 쥔 팔 */}
        <path d="M27 47c0 13 7 23 24 30l4-6c-11-6-16-13-17-25" />
        <circle cx="55" cy="75.5" r="3.8" />
      </g>
      <path d="M35.5 27.5c1.2 1.2 2.7 1.5 4.2.8" strokeWidth="1.8" />
      <circle cx="38" cy="20.5" r="1.4" className="fill-ink" stroke="none" />

      {/* 차돌이 */}
      <g transform="translate(112 78)" className="fill-paper">
        <g className="origin-[26px_30px] motion-safe:animate-walk-wag">
          {/* 등 위로 말린 풍성한 꼬리 */}
          <path d="M30 32c-5 2-10 2-13-1-5 0-9-3-10-7-4-3-5-8-2-12 0-5 4-9 9-9 4-3 10-3 13 1 5 1 8 6 7 11 2 6 0 12-4 17Z" />
          <path d="M13 17c2-5 10-6 13-1M17 23c2-2 5-2 7 0" />
        </g>
        <Paw x={34} step="far" />
        <Paw x={62} step="near" />
        <Paw x={28} step="near" />
        <Paw x={68} step="far" />
        {/* 몸: 엉덩이와 가슴 털 */}
        <path d="M52 21c-8-1-18 0-25 4-4 2-6 5-6 9l-3 3 2 3c-1 3 0 6 2 8l-1 4 5 1c2 3 6 4 9 3l3 3 4-3c4 1 8 1 12 0l3 3 4-3c4 1 8 0 10-3l4 0 0-4c3-3 5-7 4-11l3-3-4-4c0-3-1-6-3-8Z" />
        {/* 하네스 */}
        <path d="M46 23c-4 10-4 22 0 33" className="stroke-moss" fill="none" strokeWidth="2.6" />
        {/* 귀 */}
        <path d="M54 9c-2-3-2-7 0-9 4 0 7 3 9 7M69 6c1-4 4-6 7-6 2 3 1 7-1 10" />
        {/* 동그란 얼굴과 볼털 */}
        <path d="M65 4c7-1 12 3 14 9 1 2 3 3 5 4 3 1 3 5 0 6-1 1-2 1-3 1 0 3-1 5-3 7l0 4-4-1c-2 2-4 3-6 3l-3 3-3-3c-3 0-6-1-8-3l-4 1 0-4c-2-2-3-4-3-7l-3-2 3-3c0-9 8-15 18-15Z" />
        <path d="M81 24c-3 2-7 1-9-1" />
        <ellipse cx="84" cy="18.5" rx="2.5" ry="2" className="fill-ink" stroke="none" />
        <circle cx="72.5" cy="15" r="1.9" className="fill-ink" stroke="none" />
      </g>

      {/* 리드줄: 손에서 하네스까지 */}
      <path d="M57 77c14 26 58 34 101 25" className="stroke-moss" strokeWidth="2.6" />
    </svg>
  );
}

type Step = "near" | "far";
/** 벌린 다리(near 는 뒤, far 는 앞)를 반대쪽까지 흔들고 제자리로 돌아온다. */
const swing: Record<Step, string> = {
  near: "motion-safe:animate-walk-step [--walk-swing:-18deg]",
  far: "motion-safe:animate-walk-step [--walk-swing:18deg]",
};

function Leg({ x, step }: { x: number; step: Step }) {
  return (
    <g transform={`translate(${x} 98)`}>
      <g transform={`rotate(${step === "near" ? 9 : -9})`}>
        <g className={`origin-[0px_0px] ${swing[step]}`}>
          <path d="M-5 0-4 43h8L5 0" />
          <path className="fill-ink" d="M-5 43v7h16c0-4-3-6-7-7Z" />
        </g>
      </g>
    </g>
  );
}

function Paw({ x, step }: { x: number; step: Step }) {
  return (
    <g transform={`translate(${x} 53)`}>
      <g transform={`rotate(${step === "near" ? 9 : -9})`}>
        <g className={`origin-[0px_0px] ${swing[step]} [animation-duration:0.21s] [animation-iteration-count:16]`}>
          <path d="M-3.5 0-3 16c0 3 8 3 7.5-.5L4 0" />
        </g>
      </g>
    </g>
  );
}
