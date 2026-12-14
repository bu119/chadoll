import Link from "next/link";

type ChipProps = {
  href: string;
  label: string;
  /** 사진 수. 화면 읽기 프로그램에는 "38장"으로 읽힌다. */
  count?: number;
  /** 지금 보고 있는 주제면 moss 바탕 + paper 글자 */
  current?: boolean;
  /** 눌렀을 때 새 페이지 맨 위로 갈지. 사진첩 안에서 주제만 바꿀 때는 false 로 자리를 지킨다. */
  scroll?: boolean;
};

/**
 * 주제 칩. 사진첩 주제 버튼과 홈 MOMENTS 주제 버튼이 같이 쓴다. 누르는 곳(바깥 링크)은 늘 48px 이상.
 * 휴대폰은 보이는 칩(테두리·바탕, 안쪽 span)을 40px로 낮추고 좌우 여백 14px, 숫자 16px로 가볍게 둔다.
 * 링크는 보이는 칩과 폭이 같고 위아래로만 4px씩 투명하게 넓혀서, 이웃 칩과 누르는 곳이 겹치지 않는다.
 * 데스크톱은 48px 칩, 좌우 여백 20px, 숫자 20px 그대로다.
 * 선택된 칩은 moss 를 쓰는 다섯 곳 중 하나다.
 */
export function Chip({ href, label, count, current = false, scroll = false }: ChipProps) {
  return (
    <Link
      href={href}
      scroll={scroll}
      aria-current={current ? "page" : undefined}
      className="group inline-flex min-h-12 shrink-0 items-center whitespace-nowrap rounded-[3px] text-lg"
    >
      <span
        className={`inline-flex h-10 items-center rounded-[3px] border px-3.5 transition-colors md:h-12 md:px-5 ${
          current ? "border-moss bg-moss text-paper" : "border-apricot text-ink group-hover:border-shade"
        }`}
      >
        {label}
        {count !== undefined ? (
          <span
            className={`ml-1.5 font-serif text-base lining-nums md:ml-2 md:text-xl ${current ? "text-paper" : "text-shade"}`}
          >
            <span className="sr-only"> </span>
            {count}
            <span className="sr-only">장</span>
          </span>
        ) : null}
      </span>
    </Link>
  );
}
