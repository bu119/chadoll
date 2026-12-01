type SectionLabelProps = {
  /** 섹션 번호. 두 자리로 보인다(1 → "01"). */
  no: number;
  /** 영문 라벨 (대문자로 보인다) */
  children: string;
  className?: string;
};

/** 홈 섹션 위의 번호 라벨: "01 — ABOUT". 다른 페이지는 Kicker 를 쓴다. */
export function SectionLabel({ no, children, className = "" }: SectionLabelProps) {
  return (
    <p
      className={`font-serif text-base font-medium uppercase leading-none tracking-[0.24em] text-brown lining-nums ${className}`}
    >
      {String(no).padStart(2, "0")}
      <span aria-hidden="true" className="mx-3 tracking-normal">
        —
      </span>
      {children}
    </p>
  );
}
