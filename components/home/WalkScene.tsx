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

<path d="M23 38c-9 3-13 22-13 43 0 5 2 7 6 7h31c4 0 5-3 5-7 0-20-3-39-14-43-4 4-11 4-15 0Z"/>

<path d="M11 82h39" strokeWidth="1.6"/>

<path d="M21 47C15 58 15 70 18 80c4 2 8 2 12 0 4-9 5-19 4-29"/>
<path d="M20 81c0 7 8 7 8 0"/>

<path d="M31 7c8-1 12 5 12 11 2 2 2 4 0 5 0 6-4 10-10 10-8 0-13-6-13-13S24 8 31 7Z"/>
<path className="fill-ink" d="M43 17C44 8 37 4 29 4 18 4 11 12 12 22c0 5 3 9 8 10 2-2 3-4 3-7 0-3 1-6 3-8 5 1 11 1 17 0Z"/>

<path d="M35.5 27c1.2 1.2 2.7 1.5 4.2.8" strokeWidth="1.7" fill="none"/>
<circle cx="38" cy="20.5" r="1.4" className="fill-ink" stroke="none"/>
</g>

      {/* 작은누나: 앞머리 없는 긴 생머리, 리드줄을 쥐었다 */}
      <g transform="translate(54 0)">
      <g className="fill-paper"><Leg x={26} step="front" />
<Leg x={35} step="back" />
<path d="M26 30v9h10v-8" />

<path d="M23 38c-9 3-12 20-12 38 0 5 2 7 6 7h29c4 0 5-3 5-7 0-17-3-34-13-38-4 3-11 3-15 0Z"/>

<path d="M31 7c8-1 12 5 12 11 2 2 2 4 0 5 0 6-4 10-10 10-8 0-13-6-13-13S24 8 31 7Z"/>
<path className="fill-ink" d="M38 8C31 2 14 4 13 20 12 38 10 54 7 68c6 3 13 3 17 0 2-14 3-26 3-39 0-9 4-16 11-21Z"/>
<path d="M35.5 27c1.2 1.2 2.7 1.5 4.2.8" strokeWidth="1.7" fill="none"/>
<circle cx="38" cy="20.5" r="1.4" className="fill-ink" stroke="none"/>

<path d="M27 47c-2 15 5 25 22 31l5-9c-10-4-14-10-15-21"/>
<circle cx="54.5" cy="75" r="3.8"/>
</g>

      </g>
      {/* 차돌이 */}
      <g transform="translate(150 78)" className="fill-honey">
        <g className="fill-paper origin-[26px_32px] motion-safe:animate-walk-wag">
          <path d="M34.5 20.0Q36.0 22.9 35.1 25.7Q33.8 26.3 32.8 27.0Q32.9 30.3 31.0 32.4Q29.4 32.2 28.2 32.3Q26.8 35.3 24.1 36.2Q22.8 35.4 21.7 34.9Q20.9 36.8 19.8 36.9Q17.2 35.4 14.9 34.0Q13.2 35.3 12.2 34.8Q10.6 32.2 9.1 29.9Q7.1 30.3 6.8 29.2Q6.2 26.3 5.9 23.6Q4.0 22.9 4.2 21.7Q4.9 18.9 5.9 16.4Q4.5 14.9 4.7 13.7Q7.1 11.8 9.1 10.1Q8.6 8.0 9.5 7.4Q12.3 6.6 14.9 6.0Q15.3 3.9 16.4 3.8Q19.2 4.4 21.7 5.1Q24.7 3.9 27.5 4.7Q27.7 6.6 28.2 7.7Q31.4 8.0 33.2 10.3Q32.9 11.8 32.8 13.0Q35.5 14.9 36.3 17.7Q35.1 18.9 34.5 20.0Z" />
          <path d="M12 24c0-8 8-13 15-9M17 27c1-5 5-7 9-5" />
        </g>
        <Paw x={24} step="back" />
        <Paw x={34} step="front" />
        <Paw x={46} step="back" />
        <Paw x={55} step="front" />
        <path d="M62.0 43.0Q64.2 45.5 63.6 47.9Q61.6 48.6 60.4 49.3Q61.2 52.2 59.5 54.4Q57.3 54.4 55.7 54.8Q55.1 57.7 52.5 59.4Q50.3 58.7 48.7 58.7Q46.6 61.2 43.4 62.2Q41.7 60.9 40.2 60.4Q39.0 62.2 37.5 62.4Q34.3 60.9 31.4 59.8Q29.4 61.2 27.9 61.1Q25.7 58.7 23.5 57.0Q20.9 57.7 20.2 56.7Q18.7 54.4 17.6 52.2Q14.8 52.2 14.2 51.3Q14.4 48.6 14.4 46.2Q11.8 45.5 11.2 44.4Q13.2 42.0 14.4 39.8Q12.4 38.4 12.6 37.4Q15.4 35.5 17.6 33.8Q16.4 32.0 16.9 30.9Q20.6 30.1 23.5 29.0Q23.3 27.0 24.7 26.7Q28.2 26.4 31.4 26.2Q32.2 24.2 33.6 24.0Q37.1 24.9 40.2 25.6Q43.8 24.2 47.0 25.1Q47.8 26.4 48.7 27.3Q52.7 27.0 55.4 28.5Q55.4 30.1 55.7 31.2Q59.6 32.0 61.5 34.1Q60.6 35.5 60.4 36.7Q63.6 38.4 63.8 40.9Q62.8 42.0 62.0 43.0Z" />
        {/* 하네스 */}
        <path d="M39 28c-4 8-4 21 0 32" className="fill-none stroke-moss" strokeWidth="2.4" />
        <path d="M46 13C44 7 45 4 47 3c4 0 7 2 9 5M68 8c2-3 5-5 9-5 2 1 3 4 1 10" />
        <path d="M82.5 26.0Q84.4 28.4 83.9 30.7Q82.4 31.2 81.5 31.7Q82.5 34.5 81.3 36.7Q79.6 36.6 78.6 36.9Q78.6 39.8 76.9 41.7Q75.1 41.0 74.0 41.0Q73.0 43.8 70.6 44.8Q69.3 44.0 68.3 43.6Q66.4 46.0 63.8 46.3Q62.8 45.1 62.0 44.5Q61.1 46.3 60.2 46.4Q57.9 44.8 55.7 43.6Q54.2 45.1 53.5 44.6Q51.6 42.7 50.0 41.0Q48.0 42.0 47.3 41.5Q46.4 39.0 45.4 36.9Q43.3 37.3 42.7 36.7Q42.7 34.0 42.5 31.7Q40.3 31.5 39.8 30.8Q40.9 28.3 41.5 26.0Q39.5 25.2 39.9 24.4Q41.2 22.3 42.5 20.3Q40.8 19.0 41.3 18.3Q43.5 16.6 45.4 15.1Q44.3 13.4 45.1 13.0Q47.6 11.9 50.0 11.0Q49.5 9.1 50.1 8.5Q53.1 8.6 55.7 8.4Q55.9 6.4 56.7 6.1Q59.5 7.0 62.0 7.5Q64.7 5.8 67.2 6.5Q67.8 7.6 68.3 8.4Q71.4 7.5 74.0 8.3Q73.8 10.1 74.0 11.0Q77.3 11.1 79.4 12.6Q78.7 14.1 78.6 15.1Q81.7 16.1 83.0 18.2Q81.9 19.4 81.5 20.3Q84.1 22.0 84.6 24.4Q83.2 25.2 82.5 26.0Z" />
        <ellipse cx="62" cy="33.5" rx="8.5" ry="6.5" className="fill-paper" stroke="none" />
        <path d="M58.5 35.5c0 7 7 7 7 0Z" className="fill-apricot" strokeWidth="1.4" />
        <path d="M55.5 34c1 2.5 5.5 2.5 6.5 0 1 2.5 5.5 2.5 6.5 0" className="fill-none" strokeWidth="1.5" />
        <ellipse cx="62" cy="30" rx="3.2" ry="2.4" className="fill-ink" stroke="none" />
        <circle cx="54.5" cy="24" r="2.3" className="fill-ink" stroke="none" />
        <circle cx="69.5" cy="24" r="2.3" className="fill-ink" stroke="none" />
      </g>
      {/* 리드줄: 손에서 하네스까지 */}
      <path d="M110 76c12 24 44 34 79 31" className="stroke-moss" strokeWidth="2.4" />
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
        <path d="M-4 0v15c0 3 8 3 8 0V0" />
      </g>
    </g>
  );
}
