/**
 * 차돌이의 리드줄을 닮은 손그림 선. 홈 함께한 날 숫자 밑과 /about 비포·애프터 아래(WalkedDays) 두 곳에만 쓴다. 색은 포인트색 text-moss.
 * draw 가 "hidden" 이면 숨겨 두고, "draw" 가 되면 왼쪽부터 그려진다(globals.css 의 leash-*).
 * 선 굵기를 늘이지 않는 SVG(non-scaling-stroke)라 stroke-dashoffset 대신, 바깥 감싸개를 왼쪽에서 밀어 넣고
 * 안쪽 선은 반대로 밀어 제자리에 둔 채 왼쪽부터 드러나게 한다(transform 만 쓴다).
 */
export function LeashLine({ className = "", draw = "shown" }: { className?: string; draw?: "shown" | "hidden" | "draw" }) {
  return (
    <span aria-hidden="true" data-leash={draw} className={`block overflow-hidden ${className}`}>
      <span className="leash-inner block">
        <svg viewBox="0 0 240 18" fill="none" preserveAspectRatio="none" className="block h-4 w-full">
          <path
            d="M4 10C28 3 50 15 82 8s52-5 84 2 46 2 70-4"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </span>
    </span>
  );
}
