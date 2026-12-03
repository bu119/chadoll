"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/** 같은 묶음 안에서 하나씩 늦게 나타나는 간격 */
const STEP_MS = 100;

type RevealProps = {
  children: ReactNode;
  /** 같은 묶음 안의 순서(0부터). 순서 × 100ms 늦게 나타난다. */
  order?: number;
  className?: string;
};

/**
 * 화면에 들어오면 천천히 올라오며 나타난다(홈·소개 페이지의 단 하나뿐인 등장 모션, 스타일은 globals.css 의 [data-reveal]).
 * - 서버 HTML은 보이는 상태라 JS가 없어도 내용이 보인다.
 * - 처음 열었을 때 이미 화면 안에 있는 것은 건드리지 않는다(보였다가 사라지는 깜박임 방지).
 * - 움직임 줄이기 설정이면 아무것도 하지 않는다.
 */
export function Reveal({ children, order = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.dataset.reveal = "hidden";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        element.dataset.reveal = "shown";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={order ? ({ "--reveal-delay": `${order * STEP_MS}ms` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
