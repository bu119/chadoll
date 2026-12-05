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
 * 주제 칩. 사진첩 주제 버튼과 홈 MOMENTS 주제 버튼이 같이 쓴다. 누르는 곳은 48px 이상.
 * 휴대폰은 좌우 여백을 24px로 넓혀, 한 줄 칩 줄의 끝 칩이 화면 끝에 걸쳐 보이게 한다(옆으로 더 있다는 표시).
 * 선택된 칩은 moss 를 쓰는 네 곳 중 하나다.
 */
export function Chip({ href, label, count, current = false, scroll = false }: ChipProps) {
  return (
    <Link
      href={href}
      scroll={scroll}
      aria-current={current ? "page" : undefined}
      className={`inline-flex min-h-12 shrink-0 items-center whitespace-nowrap rounded-[3px] border px-6 text-lg md:px-5 transition-colors ${
        current ? "border-moss bg-moss text-paper" : "border-apricot text-ink hover:border-shade"
      }`}
    >
      {label}
      {count !== undefined ? (
        <span className={`ml-2 font-serif text-xl lining-nums ${current ? "text-paper" : "text-shade"}`}>
          <span className="sr-only"> </span>
          {count}
          <span className="sr-only">장</span>
        </span>
      ) : null}
    </Link>
  );
}
