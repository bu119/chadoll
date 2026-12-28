import Link from "next/link";

/** 상세 페이지 맨 위에서 목록으로 돌아가는 링크. 앱에서 흔히 보는 "‹ 목록" 모양이다. */
type BackLinkProps = { href: string; children: string; onClick?: () => void };

export function BackLink({ href, children, onClick }: BackLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="press -ml-3 inline-flex min-h-12 items-center gap-1 rounded-full pl-1.5 pr-4 font-semibold hover:bg-honey"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.5 5.5 8 12l6.5 6.5" />
      </svg>
      {children}
    </Link>
  );
}
