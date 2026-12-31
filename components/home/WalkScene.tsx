/**
 * 표지 가운데 빈 자리에서 큰누나, 작은누나, 차돌이가 리드줄 위를 나란히 걷는 그림. 넓은 데스크톱에만 둔다.
 * 왼쪽에서 걸어 들어와 멈추고 다시 움직이지 않는다. 움직임 줄이기 설정이면 처음부터 멈춰 있다.
 * 선은 ink, 리드줄은 moss 이고, 옷과 털은 있는 색(honey, apricot, shade, paper)으로만 칠한다.
 */
export function WalkScene({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 152"
      aria-hidden="true"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`stroke-ink motion-safe:animate-walk-in ${className}`}
    >
      {/* 큰누나: 앞머리 있는 숏컷, 살구색 맨투맨, 흰 바지, 까만 운동화 */}
      <Leg x={27} step="back" pants="fill-paper" shoe="fill-ink" />
      <Leg x={33} step="front" pants="fill-paper" shoe="fill-ink" />
      <Torso />
      <Head />
      <path
        d="M43 15.5C43 7 37 2.8 29 3.2 19 3.7 13.5 10 14 18c.3 5 2.3 8.3 5.5 10.8 1.8 1.4 3.6 2.2 5.2 2.7l1.6-.5c-.3-2.3 0-4.5.7-6.5 1.2-2.5 1.7-5 3.2-8 1.3 1.2 2.6 1.6 4 1.5l.3-1c1.4.8 2.9 1 4.3.7l.2-1c1.3.2 2.7-.2 4-1.2Z"
        className="fill-ink"
        strokeWidth="1"
      />
      <path d="M18 14.5c1.3-3.5 4.3-6 8-6.5" className="stroke-paper" strokeWidth="0.9" />
      <path d="M27.5 21c-3-1.5-5 .5-4.5 3 .3 2 2 3.5 4 2.5" className="fill-paper" strokeWidth="1.2" />
      <ellipse cx="34.5" cy="76" rx="3.1" ry="2.7" className="fill-paper" />
      <path
        d="M24.5 43c-3 7-5 14-4 19.5 1.5 4.5 5.5 9 10.5 13.3l3.8-4.8c-3.3-3.2-5.8-6.2-6.3-9.2.5-5.8 2.5-10.8 4-15.8"
        className="fill-apricot"
      />

      {/* 작은누나: 옆앞머리를 내린 긴 생머리, 흰 맨투맨, 짙은 바지, 흰 운동화. 리드줄을 쥐었다 */}
      <g transform="translate(54 0)">
        <Leg x={27} step="front" pants="fill-shade" shoe="fill-paper" />
        <Leg x={33} step="back" pants="fill-shade" shoe="fill-paper" />
        <Torso light />
        <Head />
        <path
          d="M37.5 7.5C31 2 13.5 3 13 19c-.3 13 .3 24-.8 35-.3 3-.7 5.5-1.2 8 4 1.6 8.5 1.6 12.5 0 1.5-8 2-17 1.7-26-.2-4 0-8 .8-11 .5-7 4-13 11.5-17.5Z"
          className="fill-ink"
          strokeWidth="1"
        />
        <path
          d="M37.5 7.5C31.5 11 28.5 17 28.5 23c0 5 1 8.5-1 12.5 3.5-2 5-6 4.5-10.5-.5-6.5 1.5-12.5 5.5-17.5ZM37.5 7.5c3 1 5 3.5 5.5 8-2-2.5-4-5-5.5-8Z"
          className="fill-ink"
          strokeWidth="1"
        />
        <path d="M17 18c.5-5 4-9 9-10.5M17.5 27c.3 10 .2 19-1 28" className="stroke-paper" strokeWidth="0.9" />
        <ellipse cx="52.5" cy="69.8" rx="3.2" ry="2.8" className="fill-paper" />
        <path
          d="M27 44c-1.5 8-.5 15.5 3 20.5 5.5 5 12.5 7.5 19.5 8.3l1-6c-5.5-.8-10.8-3-14-6-1.5-4.5-2-9.5-2-14.8"
          className="fill-paper"
        />
      </g>

      {/* 리드줄: 손에서 하네스까지. 꼬리 뒤로 지나간다 */}
      <path d="M107 70c15 30 54 41 89.5 29" className="stroke-moss" strokeWidth="2.2" />

      {/* 차돌이: 앞을 보고 걷는 옆모습. 갈색 털에 흰 꼬리와 크림색 가슴 털 (사진 gallery-187 의 자세) */}
      <g transform="translate(150 78)" className="fill-honey">
        <Paw x={35} step="front" />
        <Paw x={65} step="back" />
        <Paw x={27} step="back" />
        <Paw x={57} step="front" />
        <path d="M68 8c.5-3.5 2-5.5 4-6 2 1.5 3 4.5 2.5 8" />
        <path d={BODY} stroke="none" />
        {/* 볼에서 가슴까지 풍성한 크림색 갈기 */}
        <clipPath id="walk-body">
          <path d={BODY} />
        </clipPath>
        <path
          d="M55.5 24c-3.5 5-3.5 11-1 16l2.5-.5c1 4.5 3.5 8 7 10.5l1.5-1.5c1.5 2 3.5 3.5 6 4.5l14-6V28l-8.5 1c-7.5 2.5-16.5 1-21.5-5Z"
          clipPath="url(#walk-body)"
          className="fill-paper"
          stroke="none"
        />
        <path d="M55.5 24c-3.5 5-3.5 11-1 16l2.5-.5c1 4.5 3.5 8 7 10.5" strokeWidth="1.2" className="fill-none" />
        <path d={BODY} className="fill-none" />
        <path d="M46.5 21c3 11 3.8 22 3 34.5" className="fill-none stroke-moss" strokeWidth="2.2" />
        <g className="fill-paper origin-[24px_26px] motion-safe:animate-walk-wag">
          <path d="M25 29C14 29 7 22 7 13 7 8 9 3 13 0c1 1.7 1.7 3.3 2 5 3-5 9-8 15-7-1 1.7-1.5 3.3-1.5 5C34 2 39 4 42 8c-2.5.5-4 1.5-5 3 3 1 5 3 6 6-6 0-9 2-10.5 6C31 27 29 29 25 29Z" />
          <path d="M22 23c-4-2-6.5-5.5-6.5-10M27 19c-1.3-3-1.2-6 .5-9" className="fill-none" strokeWidth="1.2" />
        </g>
        <path d="M54 13.5C52.5 8 53.5 3.5 56 2c4.5 1.2 7.5 4.5 8.5 9.5" />
        <path d="M56.7 10.8c-.5-2.3-.2-4.3.5-5.6 1.7.9 3 2.7 3.7 5Z" className="fill-apricot" stroke="none" />
        <path d="M76.8 26c.3 3.8 4.2 3.8 4.5.3Z" className="fill-apricot" strokeWidth="1.2" />
        <path d="M82 25.3c-3 1.7-6 1.2-7.8-1.5" className="fill-none" strokeWidth="1.4" />
        <ellipse cx="82.5" cy="21.5" rx="2.5" ry="2.1" className="fill-ink" stroke="none" />
        <circle cx="72.8" cy="18" r="2.1" className="fill-ink" stroke="none" />
        <circle cx="73.5" cy="17.3" r="0.6" className="fill-paper" stroke="none" />
      </g>
    </svg>
  );
}

/** 차돌이 몸과 머리의 윤곽: 둥근 이마, 짧은 주둥이, 동그란 몸 */
const BODY =
  "M31 25c6 .3 11-.7 15-4 1-9.5 8-15.5 17-15.5 8.5 0 15 5 16 12.5 1.8 1 3.3 1.9 4.5 3 1.5 1.3 1.5 3.2.3 4.4-1.5 1.6-4 2.3-6.3 2.4 3.5 4.5 4.5 10 2.5 15.2l-1.5 0c-.8 5-4 9-9 11l-1.5-1.2c-6 3.7-13 4.2-19 2.7-3.5.8-7 .8-10 0-7 1.5-14.5.5-19-5l-1.3.3c-4-6-4.5-14-.7-19.8 3-4.5 7.5-6.3 13-6Z";

/** 목, 옷깃, 몸통. 두 누나가 같은 모양을 쓴다. */
function Torso({ light = false }: { light?: boolean }) {
  return (
    <g>
      <path d="M26.5 29v8h8v-7" className="fill-paper" />
      <path
        d="M25.5 35.5c-5 1.5-7.5 7-7.8 14-.2 7 1.3 12 1.6 18 .2 5-.3 9.5-.8 14 7 1.7 15 1.7 22 0 0-5 .3-9.5.5-14 .7-6.5 1.7-12 1-18-.6-7-2.5-12.5-6.5-14-3 2.3-7 2.3-10 0Z"
        className={light ? "fill-paper" : "fill-apricot"}
      />
      <path d="M18.9 77.5c7 1.6 14.6 1.6 21.5 0" strokeWidth="1.1" />
      <path d="M24.3 36.5c3.5 3 8.8 3 12.3 0" strokeWidth="1.1" />
    </g>
  );
}

/** 앞을 보는 옆얼굴. 머리카락은 사람마다 따로 얹는다. */
function Head() {
  return (
    <g>
      <path
        d="M31 7c8-1 12 5 12 11 .2 1.2 1.8 2.5 1.7 3.5-.1.8-1.2 1-1.7 1.5 0 6-4 10-10 10-8 0-13-6-13-13S24 8 31 7Z"
        className="fill-paper"
      />
      <ellipse cx="35" cy="25.2" rx="2.3" ry="1.4" className="fill-apricot" stroke="none" />
      <circle cx="38" cy="20.5" r="1.3" className="fill-ink" stroke="none" />
      <path d="M37.5 27.6c1.1.7 2.3.7 3.4-.1" strokeWidth="1.3" />
    </g>
  );
}

type Step = "front" | "back";

/** 앞뒤로 벌린 다리를 반대쪽까지 흔들고 제자리로 돌아온다. */
const swing: Record<Step, string> = {
  back: "motion-safe:animate-walk-step [--walk-swing:-18deg]",
  front: "motion-safe:animate-walk-step [--walk-swing:18deg]",
};

/** 주름을 잡은 통 넓은 바지와 끈을 묶은 운동화 */
function Leg({ x, step, pants, shoe }: { x: number; step: Step; pants: string; shoe: string }) {
  const onInk = shoe === "fill-ink";
  return (
    <g transform={`translate(${x} 83) rotate(${step === "back" ? 9 : -9})`}>
      <g className={`origin-[0px_0px] ${swing[step]}`}>
        <path d="M-5 52v5.5c-1.2 1-1.6 2.6-1.5 4.5h17.5c.3-2.6-1.3-4.3-4.5-5l-5-2.5V52Z" className={shoe} />
        <path d="M-6.5 62h17.5v1.2c0 .8-.5 1.3-1.3 1.3H-5.2c-.8 0-1.3-.5-1.3-1.3Z" className="fill-paper" strokeWidth="1.2" />
        <path d="M4.2 56.8l-1.3 1.8M6.5 57.9l-1.2 1.7" className={onInk ? "stroke-paper" : ""} strokeWidth="1" />
        <path d="M-6.5-4C-8 16-8.5 36-8.5 54c5.5 1 11 1 16.5 0C8 36 8 16 6.5-4Z" className={pants} />
        <path d="M.5 8C.3 23 .2 37 .2 50" className={onInk ? "" : "stroke-paper"} strokeWidth="0.8" />
      </g>
    </g>
  );
}

/** 차돌이 다리. 사람보다 두 배 빠르게 종종걸음을 친다. */
function Paw({ x, step }: { x: number; step: Step }) {
  return (
    <g transform={`translate(${x} 54)`}>
      <g className={`origin-[0px_0px] ${swing[step]} [animation-duration:0.25s] [animation-iteration-count:20]`}>
        <path d="M-4 0l.7 14.5c.1 2.3 1 3.5 2.8 3.5h4c2.3 0 2.3-3.3.3-4.2L4 0" />
      </g>
    </g>
  );
}
