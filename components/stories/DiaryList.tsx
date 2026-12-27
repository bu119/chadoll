"use client";

import { useState, type ReactNode } from "react";
import { chipClass } from "@/components/ui/Chip";
import { diaryCategories, type DiaryCategory } from "@/content/diary";

type DiaryListProps = {
  /** 해마다 묶은 일기. 카드는 서버에서 그려 넘긴다. */
  years: { year: string; items: { slug: string; category: DiaryCategory; wide: boolean; card: ReactNode }[] }[];
};

const filters = ["전체", ...diaryCategories] as const;

/** 일기 목록과 분류 고르기. 처음에는 모두 보이고, 분류를 고르면 그 일기만 남긴다. */
export function DiaryList({ years }: DiaryListProps) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("전체");
  const shown = years
    .map(({ year, items }) => ({ year, items: items.filter((item) => filter === "전체" || item.category === filter) }))
    .filter(({ items }) => items.length > 0);
  const count = shown.reduce((sum, { items }) => sum + items.length, 0);

  return (
    <>
      <div
        role="group"
        aria-label="일기 분류"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] md:mx-0 md:px-0"
      >
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
            className={chipClass(filter === name)}
          >
            {name}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        일기 {count}편
      </p>

      {shown.map(({ year, items }) => (
        <section key={year} className="mt-5 pt-11 md:mt-10 md:grid md:grid-cols-[3fr_9fr] md:gap-6 md:pt-14">
          <h2 className="mb-5 self-start font-serif text-[64px] font-light leading-none tracking-[-0.03em] lining-nums md:sticky md:top-8 md:text-[min(7.4vw,104px)]">
            {year}
          </h2>
          <ul className="grid grid-flow-dense gap-12 md:grid-cols-2 md:gap-x-6 md:gap-y-[72px]">
            {items.map((item) => (
              <li key={item.slug} className={item.wide ? "md:col-span-2" : ""}>
                {item.card}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
