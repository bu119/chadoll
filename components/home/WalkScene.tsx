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
      {/* 큰누나: 앞머리 있는 숏컷, 오버핏 후디에 손을 넣고 카고 바지와 두툼한 운동화 */}
      <Leg x={26} step="back" look="baggy" />
      <Leg x={33} step="front" look="baggy" />
      <path d="M26.5 29v8h8v-7" className="fill-paper" />
      <path
        d="M25 36c-6 1-9.3 6-9.8 14-.4 9 0 18 .6 26.5.3 2 1.4 3 3.3 3.2 7 .8 14 .8 20.5 0 2-.3 3-1.3 3.2-3.2.7-8.5 1.2-18 .5-26.5C42.5 41 40 37 36 36c-3 1.5-8 1.5-11 0Z"
        className="fill-shade"
      />
      <path d="M16 74.8c9 1.3 18 1.3 26.7 0" strokeWidth="1.1" />
      <Head />
      <path
        d="M43 15.5C43 7 37 2.8 29 3.2 19 3.7 13.5 10 14 18c.3 5 2.3 8.3 5.5 10.8 1.8 1.4 3.6 2.2 5.2 2.7l1.6-.5c-.3-2.3 0-4.5.7-6.5 1.2-2.5 1.7-5 3.2-8 1.3 1.2 2.6 1.6 4 1.5l.3-1c1.4.8 2.9 1 4.3.7l.2-1c1.3.2 2.7-.2 4-1.2Z"
        className="fill-ink"
        strokeWidth="1"
      />
      <path d="M18 14.5c1.3-3.5 4.3-6 8-6.5" className="stroke-paper" strokeWidth="0.9" />
      <path d="M27.5 21c-3-1.5-5 .5-4.5 3 .3 2 2 3.5 4 2.5" className="fill-paper" strokeWidth="1.2" />
      {/* 등에 늘어진 모자, 끈, 주머니에 넣은 손 */}
      <path
        d="M25 31.5c-5.5-.5-9.5 3-9.3 8 4 3.7 11.3 4.7 17.3 2.8 3.3-1 5.3-3.3 5.3-6.3-1.3-.3-2.5-.5-3.8-.5-3.5 1-7.5-.7-9.5-4Z"
        className="fill-shade"
      />
      <path d="M34 42.5l.3 6.5M37 41l.7 6" className="stroke-paper" strokeWidth="1.1" />
      <path d="M33.5 60.5h7l2 11.5" strokeWidth="1.1" />
      <path
        d="M23.5 46c-3.8 6-5 13-3.2 19 3.5 4.5 9 6.8 14.7 6.8l-1.5-11.3c-2 0-3.5-.3-4.7-1 .5-4 1.7-7.5 3.2-11"
        className="fill-shade"
      />

      {/* 작은누나: 옆앞머리를 내린 긴 생머리, 셔츠 깃을 꺼낸 니트와 일자 슬랙스. 리드줄을 쥐었다 */}
      <g transform="translate(54 0)">
        <Leg x={27} step="front" look="neat" />
        <Leg x={32.5} step="back" look="neat" />
        <path d="M26.5 29v8h8v-7" className="fill-paper" />
        <path d="M19 78v4.5c7 1.5 14 1.5 20.5 0V78" className="fill-paper" />
        <path
          d="M25.5 35.5c-4.7 1.5-7 6.5-7.3 13.5-.2 7 1.1 11.5 1.3 17 .2 5-.3 9-.7 13 6.7 1.6 14.2 1.6 21 0 0-4.5.2-8.5.5-13 .6-6 1.4-11 .8-17-.6-6.7-2.3-12-6.1-13.5-3 2-6.5 2-9.5 0Z"
          className="fill-honey"
        />
        <path d="M19.2 75.5c6.8 1.5 13.8 1.5 20.5 0" strokeWidth="1.1" />
        <path d="M26 34.5c1.5 2.5 4 4 7 4.5l1.5-3.5 4 4.5-3 3.5-3-3.5c-3.5-.3-6.5-2-8-4.5Z" className="fill-paper" strokeWidth="1.2" />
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
          className="fill-honey"
        />
      </g>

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
        {/* 조끼형 하네스: 목과 가슴을 감싸고 앞다리 뒤로 두른다. 등의 고리에 리드줄을 건다 */}
        <g clipPath="url(#walk-body)">
          <path
            d="M37 22.5c5 1 9-.5 12.2-4C50 31 59 41 81 40.5v6c-9 1.5-18 1-24.5-2-3.5 2.5-5.5 7-5.7 13h-7.3c.3-12-1.5-24-6.5-35Z"
            className="fill-moss"
          />
          <path d="M46.5 24.5c2.5 9.5 8 15.5 16.5 18.5" className="fill-none stroke-paper" strokeWidth="1" />
        </g>
        <path d={BODY} className="fill-none" />
        <g className="fill-paper origin-[24px_26px] motion-safe:animate-walk-wag">
          <path d="M22 29C12 29 5 22 5 13 5 8 7 3.5 10.5.5c1 1.7 1.7 3.2 2 4.8 2.8-4.8 8.2-7.5 13.5-6.5-1 1.6-1.4 3.2-1.4 4.7 5-1 9.4.8 12.2 4.5-2.3.5-3.6 1.5-4.6 2.9 2.7.9 4.5 2.8 5.4 5.5-5.4 0-7.8 2-9.2 5.6C27.3 27.1 25.5 29 22 29Z" />
          <path d="M19 23c-3.5-2-5.7-5-5.7-9.5M23.7 19c-1.2-2.7-1.1-5.4.4-8" className="fill-none" strokeWidth="1.2" />
        </g>
        <circle cx="42.5" cy="22" r="2" className="fill-paper" strokeWidth="1.3" />
        <path d="M54 13.5C52.5 8 53.5 3.5 56 2c4.5 1.2 7.5 4.5 8.5 9.5" />
        <path d="M56.7 10.8c-.5-2.3-.2-4.3.5-5.6 1.7.9 3 2.7 3.7 5Z" className="fill-apricot" stroke="none" />
        <path d="M76.8 26c.3 3.8 4.2 3.8 4.5.3Z" className="fill-apricot" strokeWidth="1.2" />
        <path d="M82 25.3c-3 1.7-6 1.2-7.8-1.5" className="fill-none" strokeWidth="1.4" />
        <ellipse cx="82.5" cy="21.5" rx="2.5" ry="2.1" className="fill-ink" stroke="none" />
        <circle cx="72.8" cy="18" r="2.1" className="fill-ink" stroke="none" />
        <circle cx="73.5" cy="17.3" r="0.6" className="fill-paper" stroke="none" />
      </g>

      {/* 리드줄: 손에서 하네스 고리까지 */}
      <path d="M107 70c17 24 50 38 85.5 29.5" className="stroke-moss" strokeWidth="2" />
    </svg>
  );
}

/** 차돌이 몸과 머리의 윤곽: 둥근 이마, 짧은 주둥이, 동그란 몸 */
const BODY =
  "M31 25c6 .3 11-.7 15-4 1-9.5 8-15.5 17-15.5 8.5 0 15 5 16 12.5 1.8 1 3.3 1.9 4.5 3 1.5 1.3 1.5 3.2.3 4.4-1.5 1.6-4 2.3-6.3 2.4 3.5 4.5 4.5 10 2.5 15.2l-1.5 0c-.8 5-4 9-9 11l-1.5-1.2c-6 3.7-13 4.2-19 2.7-3.5.8-7 .8-10 0-7 1.5-14.5.5-19-5l-1.3.3c-4-6-4.5-14-.7-19.8 3-4.5 7.5-6.3 13-6Z";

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

/** 큰누나는 통 넓은 카고 바지에 두툼한 운동화, 작은누나는 주름 잡은 일자 슬랙스에 흰 단화 */
function Leg({ x, step, look }: { x: number; step: Step; look: "baggy" | "neat" }) {
  return (
    <g transform={`translate(${x} 83) rotate(${step === "back" ? 9 : -9})`}>
      <g className={`origin-[0px_0px] ${swing[step]}`}>
        {look === "baggy" ? (
          <>
            <path d="M-6 52v5c-1.5 1-2 2.5-2 4.5h21c.2-3-1.7-4.8-5-5.3L3 53.5V52Z" className="fill-paper" />
            <path d="M-8.3 60.5h21.6v2.5c0 1.2-.8 2-2 2h-17.6c-1.2 0-2-.8-2-2Z" className="fill-ink" strokeWidth="1.2" />
            <path d="M-7.5-4C-10 14-11 34-10.5 53c.1 2.2 1 3.3 3 3.5 4.5.5 9.5.5 14 0 2-.2 3-1.3 3-3.5C10 34 9.5 14 7.5-4Z" className="fill-apricot" />
            <path d="M-5.5 19.5h10v11.5h-10ZM-5.5 23.5h10M-9 51.5c4 1.3 8 1.3 11.5.2" strokeWidth="1.1" />
          </>
        ) : (
          <>
            <path d="M-4 52v6c-1 1-1.3 2.7-1.2 4.5h16.2c.2-2.5-1.2-4.2-4.2-4.8L2.5 55.5V52Z" className="fill-paper" />
            <path d="M-5.3 62.3h16.4v1.2c0 .6-.4 1-1 1H-4.3c-.6 0-1-.4-1-1Z" className="fill-paper" strokeWidth="1.2" />
            <path d="M-6-4C-7 16-7.2 36-7 54.5c4.5.8 9 .8 13.5 0C6.8 36 7 16 6-4Z" className="fill-shade" />
            <path d="M.5 8C.3 23 .2 37 .2 50" className="stroke-paper" strokeWidth="0.7" />
          </>
        )}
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
