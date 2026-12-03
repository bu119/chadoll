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
 * 헤더 바깥 틀. 바탕은 늘 paper 라서 아래로 지나가는 사진·글이 비치지 않는다.
 * 홈 맨 위에서는 구분선 없이 두고(페이지 바탕과 같은 색이라 투명해 보인다), 내리면 구분선만 생긴다.
 * 바탕까지 서서히 바꾸면 바뀌는 동안 뒤 내용이 비치므로 구분선 색만 바꾼다.
 * 다른 페이지는 늘 구분선이 있다. 주소와 스크롤을 읽는 부분만 클라이언트로 둔다.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const isHome = usePathname() === "/";
  const isScrolled = useSyncExternalStore(subscribe, scrolled, () => false);
  const lined = !isHome || isScrolled;

  return (
    <header
      className={`z-40 border-b bg-paper transition-[border-color] duration-300 md:sticky md:top-0 ${
        lined ? "border-apricot" : "border-transparent"
      }`}
    >
      {children}
    </header>
  );
}
