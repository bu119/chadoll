"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";

type ChipRowProps = {
  /** 지금 고른 칩의 주소. 바뀔 때마다 그 칩이 보이는 자리로 옮긴다. 홈처럼 고른 칩이 없으면 비워 둔다. */
  current?: string;
  children: ReactNode;
  className?: string;
};

/**
 * 칩을 눌러 주소가 바뀌는 중인지. 주제·나이마다 페이지가 달라 칩 줄이 새로 그려지므로, 컴포넌트 밖에 둔다.
 * 뒤로 가기처럼 칩을 누르지 않고 바뀐 때는 false 라서 브라우저가 돌려놓은 자리를 지킨다.
 */
let chipClicked = false;

/**
 * 칩 줄이 원래 놓인 자리에서 위에 붙을 때까지의 스크롤 위치.
 * 칩 줄(nav)은 위에 붙어 있어서 지금 위치로는 알 수 없으니, 바로 앞 형제(제목 묶음)의 끝에서 계산한다.
 */
function stuckScrollTop(nav: HTMLElement): number | null {
  const before = nav.previousElementSibling;
  if (!before) return null;
  const style = getComputedStyle(nav);
  const naturalTop = before.getBoundingClientRect().bottom + window.scrollY + parseFloat(style.marginTop);
  return Math.max(0, naturalTop - (parseFloat(style.top) || 0));
}

/**
 * 칩 목록(ul). 사진첩과 홈 MOMENTS 가 같이 쓴다. 위에 붙이는 건 쓰는 쪽(사진첩 nav)이 정한다. 늘 한 줄로 두고 넘치면 옆으로 넘긴다(고정된 칩 줄이 두꺼워지지 않게). 휴대폰은 스크롤바를 숨기고, 데스크톱은 마우스로도 넘기게 얇은 스크롤바를 보인다.
 * 휴대폰에서 고른 칩이 화면 밖에 있으면 가운데로 옮긴다. 움직임 없이 바로 옮기므로 움직임 줄이기 설정과도 맞다.
 * 칩은 자리를 지키며(scroll={false}) 주제·나이만 바꾼다. 다만 사진을 보며 칩 줄 아래로 내려와 있었다면,
 * 새 사진들이 칩 줄 바로 아래에서 시작하도록 칩 줄이 막 붙는 자리로 옮긴다(그보다 위에 있었다면 그대로).
 * 칩 줄이 넘치면 오른쪽 끝에 작은 "›"를 두어 옆으로 더 있다고 알린다. 끝까지 넘기면 사라지고, 넘치지 않으면 처음부터 없다.
 * 그라데이션은 사진 위 글자에만 쓰므로 paper 바탕 칸 하나로 둔다. 누르기를 막지 않는다.
 */
export function ChipRow({ current = "", children, className = "" }: ChipRowProps) {
  const ref = useRef<HTMLUListElement>(null);
  // 넘침 힌트의 자리. 칩 줄 오른쪽 끝(여백 포함)에 맞춘다. 넘친 칩이 없으면 null.
  const [hint, setHint] = useState<CSSProperties | null>(null);

  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    const update = () => {
      const more = row.scrollLeft + row.clientWidth < row.scrollWidth - 1;
      const wrap = row.parentElement;
      if (!more || !wrap) return setHint(null);
      setHint({
        right: wrap.clientWidth - (row.offsetLeft + row.offsetWidth),
        top: row.offsetTop,
        height: row.clientHeight,
      });
    };
    update();
    row.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(row);
    return () => {
      row.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const row = ref.current;
    if (!row) return;

    if (chipClicked) {
      chipClicked = false;
      const nav = row.closest("nav");
      const target = nav ? stuckScrollTop(nav) : null;
      if (target !== null && window.scrollY > target) window.scrollTo({ top: target, behavior: "instant" });
    }

    const chip = row.querySelector<HTMLElement>('[aria-current="page"]');
    if (!chip || row.scrollWidth <= row.clientWidth) return;
    row.scrollLeft = chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2;
  }, [current]);

  // 칩(링크)을 누른 것만 기억한다. 같은 칩을 다시 누르면 주소가 그대로라 아무 일도 없다.
  function onClick(event: MouseEvent<HTMLUListElement>) {
    const link = (event.target as HTMLElement).closest("a");
    if (link && link.getAttribute("aria-current") !== "page") chipClicked = true;
  }

  return (
    <div className="relative">
      <ul
        ref={ref}
        onClick={onClick}
        className={`relative flex gap-2 overflow-x-auto [scrollbar-width:none] max-md:[&::-webkit-scrollbar]:hidden md:[scrollbar-width:thin] ${className}`}
      >
        {children}
      </ul>
      {hint ? (
        <span
          aria-hidden="true"
          style={hint}
          className="pointer-events-none absolute flex w-8 items-center justify-center bg-paper font-serif text-2xl text-shade"
        >
          ›
        </span>
      ) : null}
    </div>
  );
}
