"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/lib/site";

/** 지금 보고 있는 메뉴에 밑줄을 긋기 위해 주소를 읽는 부분만 클라이언트로 둔다. */
export function NavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <nav aria-label="주요 메뉴" className="-mx-2 border-t border-apricot md:mx-0 md:border-t-0">
      {/* 휴대폰은 메뉴가 화면 폭을 똑같이 나누고, 칸 전체가 누르는 곳이다. 데스크톱은 링크(48px) 위아래로 8px씩 투명하게(before) 넓혀 헤더 높이(64px) 전체가 눌린다. */}
      <ul className="flex items-center md:justify-start">
        {items.map((item) => {
          const current = isCurrent(item.href);
          return (
            <li key={item.href} className="flex-1 md:flex-none">
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                aria-label={`${item.label} ${item.hint}`}
                className="group flex min-h-12 w-full flex-col items-center justify-center px-2 sm:px-3 md:relative md:w-auto md:before:absolute md:before:inset-x-0 md:before:-inset-y-2"
              >
                {/* 자간이 글자 뒤에도 붙어 왼쪽으로 쏠려 보이므로, 휴대폰은 그만큼 오른쪽을 당겨 가운데를 맞춘다. */}
                <span
                  className={`-mr-[0.1em] font-serif text-[0.95rem] font-semibold leading-none tracking-[0.1em] text-ink sm:text-base md:mr-0 ${
                    current ? "underline decoration-moss decoration-2 underline-offset-[6px]" : "group-hover:underline group-hover:decoration-apricot group-hover:decoration-2 group-hover:underline-offset-[6px]"
                  }`}
                >
                  {item.label}
                </span>
                {/* 한글 이름은 휴대폰에서만 보인다. (어르신 방문자 배려, 데스크톱은 영문만 깔끔하게) */}
                <span className="mt-1.5 text-sm leading-none text-shade md:hidden">{item.hint}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
