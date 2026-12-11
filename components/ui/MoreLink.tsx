import Link from "next/link";

type MoreLinkProps = {
  href: string;
  children: string;
  className?: string;
  /** 화살표 방향. 같은 페이지 아래로 내려가는 링크는 ↓ */
  arrow?: "→" | "↓";
};

/** 다른 페이지(나 같은 페이지 아래)로 이어지는 글자 링크. 밑줄은 글자에만 긋고 화살표에는 긋지 않는다. */
export function MoreLink({ href, children, className = "", arrow = "→" }: MoreLinkProps) {
  // 마우스를 올리면 화살표가 가는 쪽으로 살짝 밀린다.
  const nudge = arrow === "↓" ? "motion-safe:group-hover:translate-y-1" : "motion-safe:group-hover:translate-x-1";
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-12 items-center gap-2 text-lg font-semibold text-ink ${className}`}
    >
      <span className="underline decoration-moss decoration-2 underline-offset-[7px] transition-colors group-hover:decoration-ink">
        {children}
      </span>
      <span aria-hidden="true" className={`transition-transform duration-200 ${nudge}`}>
        {arrow}
      </span>
    </Link>
  );
}
