"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore, type ReactNode } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/** 조금이라도 내렸는지 */
const scrolled = () => window.scrollY > 8;

/**
 * 헤더 바깥 틀. 홈 맨 위에서는 바탕·구분선 없이 투명하게 두고, 내리면 바탕과 구분선이 생긴다.
 * 다른 페이지는 늘 바탕이 있다. 주소와 스크롤을 읽는 부분만 클라이언트로 둔다.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const isHome = usePathname() === "/";
  const isScrolled = useSyncExternalStore(subscribe, scrolled, () => false);
  const solid = !isHome || isScrolled;

  return (
    <header
      className={`z-40 border-b transition-colors duration-300 md:sticky md:top-0 ${
        solid ? "border-apricot bg-paper" : "border-transparent bg-transparent"
      }`}
    >
      {children}
    </header>
  );
}
