"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/lib/site";

/** 지금 보고 있는 메뉴에 밑줄을 긋기 위해 주소를 읽는 부분만 클라이언트로 둔다. */
export function NavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <nav aria-label="메뉴">
      <ul className="flex gap-1 max-[389px]:gap-0 md:gap-4">
        {items.map((item) => {
          const current = pathname.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={`relative inline-flex min-h-12 min-w-12 items-center justify-center px-2 max-[389px]:px-1 text-[18px] font-semibold hover:underline-moss md:text-lg md:before:absolute md:before:inset-x-0 md:before:-inset-y-3.5 ${
                  current ? "underline-moss" : ""
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
