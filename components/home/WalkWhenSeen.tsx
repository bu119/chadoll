"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * 산책 그림이 화면에 들어올 때 걷기 시작하게 한다. 휴대폰은 그림이 첫 화면 끝에 걸려서, 바로 걸으면 내려오기 전에 끝난다.
 * 처음부터 보이는 데스크톱은 기다리지 않고 걷는다. 움직임 줄이기 설정이면 멈춰 둘 움직임이 없어 아무 일도 하지 않는다.
 */
export function WalkWhenSeen({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const stage = ref.current;
    const walk = stage?.getAnimations({ subtree: true }) ?? [];
    if (!stage || walk.length === 0) return;

    let waiting = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.6) {
          observer.disconnect();
          if (waiting) walk.forEach((animation) => animation.play());
        } else if (!waiting) {
          waiting = true;
          walk.forEach((animation) => {
            animation.pause();
            animation.currentTime = 0;
          });
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className={className}>
      {children}
    </span>
  );
}
