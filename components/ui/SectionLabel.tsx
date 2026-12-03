type SectionLabelProps = {
  /** 섹션 번호. 두 자리로 보인다(1 → "01"). 인사(HELLO)처럼 번호가 없으면 비워 둔다. */
  no?: number;
  /** 영문 라벨 (대문자로 보인다) */
  children: string;
  className?: string;
};

/**
 * 홈 섹션 위의 번호 라벨: "01 — ABOUT". 번호가 없으면 "— HELLO"로, 크기·선·간격은 같다.
 * 번호와 선은 화면 읽기 프로그램에 숨기고 단어만 읽힌다. 다른 페이지는 Kicker 를 쓴다.
 */
export function SectionLabel({ no, children, className = "" }: SectionLabelProps) {
  const hasNo = no !== undefined;
  return (
    <p
      className={`font-serif text-base font-medium uppercase leading-none tracking-[0.24em] text-moss lining-nums ${className}`}
    >
      <span aria-hidden="true">
        {hasNo ? String(no).padStart(2, "0") : null}
        <span className={`${hasNo ? "mx-3" : "mr-3"} tracking-normal`}>—</span>
      </span>
      {children}
    </p>
  );
}
