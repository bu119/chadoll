/**
 * 표지 가운데 빈 자리에서 큰누나, 작은누나, 차돌이가 리드줄 위를 나란히 걷는 선 그림. 넓은 데스크톱에만 둔다.
 * 왼쪽에서 걸어 들어와 멈추고 다시 움직이지 않는다. 움직임 줄이기 설정이면 처음부터 멈춰 있다.
 * 선은 ink, 리드줄은 moss 다. 차돌이 털만 honey 로 채우고 꼬리와 입가는 흰 털이라 비워 둔다.
 */
export function WalkScene({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 152"
      aria-hidden="true"
      fill="none"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`stroke-ink motion-safe:animate-walk-in ${className}`}
    >
      {/* 큰누나: 앞머리 있는 숏컷 */}
      <g className="fill-paper"><Leg x={26} step="back" />
<Leg x={35} step="front" />
<path d="M26 30v9h10v-8" />

<path d="M25 38c-5 2-7.3 10-7.3 24 0 8-.2 15 .3 21.5 8 2.3 17 2.3 25 0 .5-7 .2-14-.2-21.5C42 48 40.5 40 36 38c-3 3-8 3-11 0Z"/>

<path d="M18 79.5c8 2 17 2 25 0" strokeWidth="1.6"/>

<path d="M26 47c-4 9-5.2 19-3.8 28 2.3 1.3 5 1.3 7.3.3C31.5 67 32.5 59 32 51"/>
<path d="M23.5 76c0 6.5 5 6.5 5 0"/>

<path d="M31 7c8-1 12 5 12 11 2 2 2 4 0 5 0 6-4 10-10 10-8 0-13-6-13-13S24 8 31 7Z"/>
<path className="fill-ink" strokeWidth="1" d="M43 15.5C43 7 37 2.8 29 3.2 19 3.7 13.5 10 14 18c.3 5 2.3 8.3 5.5 10.8 1.8 1.4 3.6 2.2 5.2 2.7l1.6-.5c-.3-2.3 0-4.5.7-6.5 1.2-2.5 1.7-5 3.2-8 1.3 1.2 2.6 1.6 4 1.5l.3-1c1.4.8 2.9 1 4.3.7l.2-1c1.3.2 2.7-.2 4-1.2Z" />
<path d="M17.5 15c1.2-4 4.5-6.5 8.5-7M23 14.5c1.5-3 4-4.8 7-5.5" className="fill-none stroke-paper" strokeWidth="0.9" />
<path d="M27.5 21c-3-1.5-5 .5-4.5 3 .3 2 2 3.5 4 2.5" strokeWidth="1.2" />

<path d="M35.5 27c1.2 1.2 2.7 1.5 4.2.8" strokeWidth="1.7" fill="none"/>
<circle cx="38" cy="20.5" r="1.4" className="fill-ink" stroke="none"/>
</g>

      {/* 작은누나: 앞머리 없는 긴 생머리, 리드줄을 쥐었다 */}
      <g transform="translate(54 0)">
      <g className="fill-paper"><Leg x={26} step="front" />
<Leg x={35} step="back" />
<path d="M26 30v9h10v-8" />

<path d="M25 38c-5 2-7.3 10-7.3 24 0 8-.2 15 .3 21.5 8 2.3 17 2.3 25 0 .5-7 .2-14-.2-21.5C42 48 40.5 40 36 38c-3 3-8 3-11 0Z"/>

<path d="M31 7c8-1 12 5 12 11 2 2 2 4 0 5 0 6-4 10-10 10-8 0-13-6-13-13S24 8 31 7Z"/>
<path className="fill-ink" strokeWidth="1" d="M37.5 7.5C31 2 13.5 3 13 19c-.5 14 .3 25-1.5 37-.5 4-1.2 8-2.5 11.5 5 1.8 10 1.8 14-.5 2.5-9 3-20 2.5-30-.2-4 0-8 .5-11 .5-8 4-14 11.5-18.5Z" />
<path className="fill-ink" strokeWidth="1" d="M37.5 7.5C31.5 11 28.5 17 28.5 23c0 5 1 9-1.5 13.5 4-2 5.5-6.5 5-11.5-.5-6.5 1.5-12.5 5.5-17.5ZM37.5 7.5c3 1 5 3.5 5.5 8-2-2.5-4-5-5.5-8Z" />
<path d="M17 18c.5-5 4-9 9-10.5M17 26c.5 12 0 24-2.5 35M21.5 28c.5 12 .5 22-1.5 32" className="fill-none stroke-paper" strokeWidth="0.9" />
<path d="M35.5 27c1.2 1.2 2.7 1.5 4.2.8" strokeWidth="1.7" fill="none"/>
<circle cx="38" cy="20.5" r="1.4" className="fill-ink" stroke="none"/>

<path d="M27.5 47c-1.5 14 6 24 20.5 30l3.5-7.5c-8.5-3.7-13-9.5-14-19.5"/>
<circle cx="53" cy="74.5" r="3.8"/>
</g>

      </g>
      {/* 리드줄: 손에서 하네스까지. 꼬리 뒤로 지나간다 */}
      <path d="M108 76c14 26 53 36 89 23" className="stroke-moss" strokeWidth="2.4" />
      {/* 차돌이: 앞을 보고 걷는 옆모습 (사진 gallery-187 의 자세) */}
      <g transform="translate(150 78)" className="fill-honey">
        <Paw x={35} step="front" />
        <Paw x={65} step="back" />
        <Paw x={27} step="back" />
        <Paw x={57} step="front" />
        <path d="M68 8c.5-3.5 2-5.5 4-6 2 1.5 3 4.5 2.5 8" />
        {/* 몸과 머리: 둥근 이마, 짧은 주둥이, 풍성한 가슴 털 */}
        <path d="M31 25c6 0 11-1 15-4 1-9.5 8-15.5 17-15.5 8.5 0 15 5 16 12.5 1.8 1 3.3 1.9 4.5 3 1.5 1.3 1.5 3.2.3 4.4-1.5 1.6-4 2.3-6.3 2.4 2 2 3 4 3 6.5l-1.5-.5c1.5 3 1.5 6 0 9l-1.5-1c0 3.5-1.5 6.5-4.5 8.5l-1-1.5c-2 3.5-5.5 5.5-10 5.5l-.5-1.5c-3 2-7 2.5-11 1.5l-.5-1.5c-3 1.5-7 1.5-10 0l-1 1.5c-4 .8-8 .5-11.5-1l-1 1c-4-1.5-6.5-4-8-7.5l-1.5.5c-1.5-3-2-6-1-9l-1.5-.5c0-4 1.5-7 4.5-9.5 3-2.5 6.5-3.3 11.5-3.3Z" />
        {/* 볼에서 가슴으로 내려오는 갈기 */}
        <path d="M55 20c-2.5 3-3 6-2 9l-1.5.5c.5 3.5 2 6 4.5 8l-1 1.2c2.5 2.5 5 3.8 8.5 4" className="fill-none" strokeWidth="1.3" />
        <path d="M66 45c2 0 4-.5 5.5-1.5M22 40c0 3 1 5.5 3 7.5" className="fill-none" strokeWidth="1.3" />
        {/* 하네스 */}
        <path d="M46.5 21c3 11 4 22 3.2 32.5" className="fill-none stroke-moss" strokeWidth="2.4" />
        {/* 등 위로 말려 올라간 흰 꼬리 */}
        <g className="fill-paper origin-[24px_26px] motion-safe:animate-walk-wag">
          <path d="M25 29C15 29 9 24 7.5 17 5 14.5 4 11.5 4.5 8L8 9.5C7.5 6 8.5 2.5 11 0l3 4c1-3.5 3.5-6 7-7l1.5 5c2.5-2.5 6-3.5 9.5-3l-1 4.5c3.5-.5 7 .5 9.5 3L37 9c2.5 1.5 4.5 4 5 7-6 .5-9 2.5-10.5 6C30.5 26 28.5 29 25 29Z" />
          <path d="M23 23c-5-2-8-6-8-11M26.5 20c-2-3-2.5-7-1-10.5M29.5 17.5c1-2.5 3-4 5.5-4.5" className="fill-none" strokeWidth="1.3" />
        </g>
        {/* 귀, 눈, 코, 웃는 입 */}
        <path d="M54 13.5C52.5 8 53.5 3.5 56 2c4.5 1.2 7.5 4.5 8.5 9.5" />
        <path d="M57 10.5c-.3-2-.1-3.7.5-5 1.5.9 2.6 2.5 3.2 4.7" className="fill-none" strokeWidth="1.2" />
        <path d="M76.8 26c.3 3.8 4.2 3.8 4.5.3Z" className="fill-apricot" strokeWidth="1.2" />
        <path d="M82 25.3c-3 1.7-6 1.2-7.8-1.5" className="fill-none" strokeWidth="1.5" />
        <ellipse cx="82.5" cy="21.5" rx="2.5" ry="2.1" className="fill-ink" stroke="none" />
        <circle cx="72.8" cy="18" r="2.1" className="fill-ink" stroke="none" />
      </g>
    </svg>
  );
}

type Step = "front" | "back";

/** 앞뒤로 벌린 다리를 반대쪽까지 흔들고 제자리로 돌아온다. */
const swing: Record<Step, string> = {
  back: "motion-safe:animate-walk-step [--walk-swing:-18deg]",
  front: "motion-safe:animate-walk-step [--walk-swing:18deg]",
};

/** 통 넓은 바지와 운동화 */
function Leg({ x, step }: { x: number; step: Step }) {
  return (
    <g transform={`translate(${x} 86) rotate(${step === "back" ? 9 : -9})`}>
      <g className={`origin-[0px_0px] ${swing[step]}`}>
        <path d="M-6 50c0 6 0 12 1 12h15c1-4-3-6-6-7l-1-5" />
        <path d="M-7-4C-10 16-11 36-10 52c6 2 14 2 19 0C10 34 9 14 8-4Z" />
        <path d="M-4 40c0 4 0 7-1 9M3 34c1 5 2 9 2 13" strokeWidth="1.2" />
      </g>
    </g>
  );
}

/** 차돌이 다리. 사람보다 두 배 빠르게 종종걸음을 친다. */
function Paw({ x, step }: { x: number; step: Step }) {
  return (
    <g transform={`translate(${x} 54)`}>
      <g className={`origin-[0px_0px] ${swing[step]} [animation-duration:0.25s] [animation-iteration-count:20]`}>
        <path d="M-4 0l.5 14.5c0 2.5 1 3.5 3 3.5H4c2.5 0 2.5-3.5.5-4.5L4 0" />
      </g>
    </g>
  );
}
