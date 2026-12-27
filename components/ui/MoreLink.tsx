import Link from "next/link";
import type { ReactNode } from "react";

/** 다른 페이지로 이어지는 글자 링크 */
export function MoreLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center font-semibold underline-moss hover:underline-offset-4 motion-safe:transition-[text-underline-offset] ${className}`}
    >
      {children}
    </Link>
  );
}
