"use client";

import { useEffect, useMemo, useState, type MouseEvent, type ReactNode } from "react";
import { chipClass } from "@/components/ui/Chip";
import { rememberListPosition, takeListPosition } from "@/components/diaries/listPosition";
import { YearNav, yearId } from "@/components/diaries/YearNav";
import { AdminLink } from "@/components/login/AdminLink";
import { ToTop } from "@/components/ui/ToTop";
import { diaryCategories, type DiaryCategory } from "@/content/diary";

/** 일기 한 편. 맨 위에 크게 놓을 모습(lead)과 한 줄 모습(row)을 서버에서 그려 넘긴다. */
export type DiaryListItem = { slug: string; year: string; category: DiaryCategory; lead: ReactNode; row: ReactNode };

/** 해가 이보다 적으면 금방 다 보이므로 연도 바로 가기를 두지 않는다. */
const MIN_YEARS_FOR_NAV = 4;

const filters = ["전체", ...diaryCategories] as const;

/** 일기 목록. 가장 새 일기를 크게 펼치고, 나머지는 해마다 묶어 한 줄씩 놓는다. 분류를 고르면 그 일기만 같은 방식으로 놓는다. */
export function DiaryList({ items }: { items: DiaryListItem[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("전체");
  const shown = useMemo(
    () => items.filter((item) => filter === "전체" || item.category === filter),
    [items, filter],
  );
  const [lead, ...others] = shown;
  const years = useMemo(() => [...new Set(shown.slice(1).map((item) => item.year))], [shown]);

  // 다른 화면에서 돌아와 다시 보일 때마다 실행된다. Next.js 가 맨 위로 옮긴 다음에 옮기도록 한 박자 늦춘다.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const position = takeListPosition();
      if (position !== null) window.scrollTo({ top: position, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  function onClickCapture(event: MouseEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest('a[href^="/diaries/"]')) rememberListPosition();
  }

  return (
    <div onClickCapture={onClickCapture}>
      {/* 휴대폰에서도 다섯 개가 한눈에 보이게 폭을 나눠 갖는다. */}
      <div
        role="group"
        aria-label="일기 분류"
        className="-mx-5 flex gap-1.5 overflow-x-auto px-5 py-1 [scrollbar-width:none] md:mx-0 md:gap-2 md:px-0"
      >
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
            className={`${chipClass(filter === name)} max-md:flex-1 max-md:justify-center max-md:px-2.5`}
          >
            {name}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        일기 {shown.length}편
      </p>

      {lead ? (
        <div key={lead.slug} className="mt-7 md:mt-10">
          <div className="mb-3 flex items-center justify-between gap-3 md:mb-5">
            <p className="text-[22px] font-semibold leading-snug tracking-[-0.02em] md:text-[28px]">
              {filter === "전체" ? "가장 최근 일기" : `가장 최근 ${filter} 일기`}
            </p>
            <AdminLink href="/diaries/new">일기 쓰기</AdminLink>
          </div>
          {lead.lead}
        </div>
      ) : null}

      {years.length >= MIN_YEARS_FOR_NAV ? <YearNav years={years} /> : null}

      {years.map((year) => (
        <section
          key={year}
          id={yearId(year)}
          className="mt-10 scroll-mt-20 md:mt-20 md:scroll-mt-24 md:grid md:grid-cols-[3fr_9fr] md:gap-6"
        >
          <h2
            tabIndex={-1}
            className="mb-4 outline-none self-start font-serif text-[44px] font-light leading-none tracking-[-0.02em] lining-nums md:sticky md:top-24 md:text-[min(6vw,84px)]"
          >
            {year}
          </h2>
          <ul className="border-b border-apricot">
            {others
              .filter((item) => item.year === year)
              .map((item) => (
                <li key={item.slug}>{item.row}</li>
              ))}
          </ul>
        </section>
      ))}
      <ToTop />
    </div>
  );
}
