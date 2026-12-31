"use client";

import { useEffect, useRef, useState } from "react";

/** 해 묶음(section)의 id */
export const yearId = (year: string) => `year-${year}`;

/** 묶음의 윗선이 화면 위에서 이만큼 안으로 들어오면 그 해를 보고 있는 것으로 친다. 묶음의 scroll-mt 보다 조금 크게 둔다. */
const READING_LINE = 140;

/**
 * 연도 바로 가기. 목록을 내려도 화면 맨 위에 붙어 있고, 지금 보고 있는 해에 밑줄을 긋는다.
 * 분류 칩과 헷갈리지 않게 칩이 아니라 숫자만 둔다. 먼 해까지 화면이 길게 흘러가지 않도록 움직임 없이 바로 옮긴다.
 */
export function YearNav({ years }: { years: string[] }) {
  const row = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const passed = years.filter((year) => {
        const section = document.getElementById(yearId(year));
        return section !== null && section.getBoundingClientRect().top <= READING_LINE;
      });
      // 맨 아래에 닿으면 마지막 해가 짧아 윗선까지 못 올라와도 그 해로 친다.
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      setCurrent((atEnd ? years.at(-1) : passed.at(-1)) ?? null);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [years]);

  // 휴대폰에서 지금 해가 화면 밖에 있으면 가운데로 옮긴다.
  useEffect(() => {
    const list = row.current;
    const button = list?.querySelector<HTMLElement>("[aria-current]");
    if (!list) return;
    list.scrollLeft = button ? button.offsetLeft - (list.clientWidth - button.offsetWidth) / 2 : 0;
  }, [current]);

  function goTo(year: string) {
    const section = document.getElementById(yearId(year));
    section?.scrollIntoView({ behavior: "instant", block: "start" });
    // 키보드와 화면 읽기 프로그램도 고른 해부터 이어서 읽게 한다.
    section?.querySelector("h2")?.focus({ preventScroll: true });
  }

  return (
    <nav
      aria-label="연도 바로 가기"
      className="sticky top-0 z-10 -mx-5 mt-10 border-b border-apricot bg-paper md:mx-0 md:mt-16"
    >
      <ul
        ref={row}
        className="relative flex overflow-x-auto px-2 py-1 [scrollbar-width:none] md:-mx-3 md:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {years.map((year) => (
          <li key={year} className="shrink-0">
            <button
              type="button"
              aria-current={year === current ? "true" : undefined}
              onClick={() => goTo(year)}
              className={`press min-h-12 px-3 font-serif text-xl lining-nums hover:text-ink ${
                year === current ? "text-ink underline-moss" : "text-shade"
              }`}
            >
              {year}
              <span className="sr-only">년</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
