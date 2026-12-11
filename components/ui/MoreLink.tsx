import Link from "next/link";

type MoreLinkProps = {
  href: string;
  children: string;
  className?: string;
};

/** 다른 페이지로 이어지는 글자 링크. 밑줄은 글자에만 긋고 화살표에는 긋지 않는다. */
export function MoreLink({ href, children, className = "" }: MoreLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-12 items-center gap-2 text-lg font-semibold text-ink ${className}`}
    >
      <span className="underline decoration-moss decoration-2 underline-offset-[7px] transition-colors group-hover:decoration-ink">
        {children}
      </span>
      <span aria-hidden="true" className="transition-transform duration-200 motion-safe:group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}
