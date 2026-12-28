import Link from "next/link";

/** 칩 모양. 링크(사진첩 주제·나이)와 버튼(일기 분류)이 같이 쓴다. */
export const chipClass = (current: boolean) =>
  `press inline-flex min-h-12 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-[1.5px] px-5 font-semibold ${
    current ? "border-moss bg-moss text-paper" : "border-apricot hover:bg-honey"
  }`;

type ChipProps = {
  href: string;
  label: string;
  /** 사진 수. 화면 읽기 프로그램에는 "38장"으로 읽힌다. */
  count?: number;
  /** 지금 보고 있는 주제·나이 */
  current?: boolean;
};

/** 사진첩 주제·나이 칩. 자리를 지키며 사진만 바꾸고, 어디로 옮길지는 ChipRow 가 정한다. */
export function Chip({ href, label, count, current = false }: ChipProps) {
  return (
    <Link href={href} scroll={false} aria-current={current ? "page" : undefined} className={chipClass(current)}>
      {label}
      {count !== undefined ? (
        <span className="font-serif text-[17px] font-normal lining-nums">
          <span className="sr-only"> </span>
          {count}
          <span className="sr-only">장</span>
        </span>
      ) : null}
    </Link>
  );
}
