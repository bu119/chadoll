"use client";

import { useEffect, useId, useRef, useState } from "react";

export type SceneLink = { id: string; title: string; years?: string | null };

/** 지금 장면을 정하는 선: 위에 붙은 칩 줄과 이 줄 바로 아래에서 이만큼 더 내려온 곳. 장면 제목이 가리지 않는 여백(scroll-mt)보다 조금 깊다. */
const LINE_BELOW = 24;

/**
 * 사진첩 주제별 보기의 "지금 장면" 줄. 위에 붙은 칩 줄(nav) 바로 아래에 붙어서, 지금 보고 있는 장면 이름과 찍은 해를 보여준다.
 * 칩 줄 바로 아래 선을 지난 마지막 장면(section[id])이 지금 장면이다. 첫 장면 제목이 칩 줄 아래로 지나가기 전에는 보이지 않는다
 * (페이지 맨 위, 칩을 눌러 칩 줄 바로 아래에서 새 사진이 시작할 때). 그래서 줄이 장면 제목을 가리지 않는다.
 * 누르면 장면 목록이 아래로 펼쳐지고, 고르면 그 장면으로 내려간다. Esc·바깥 누르기·포커스가 밖으로 나가면 닫힌다.
 * 칩 줄 아래에 겹쳐 놓아서(absolute) 나타나고 사라질 때 사진이 밀리지 않는다. 움직임은 없다.
 */
export function CurrentScene({ scenes }: { scenes: SceneLink[] }) {
  const [current, setCurrent] = useState(-1);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  // 선을 지나는 장면이나 칩 줄 아래로 지나가는 첫 장면 제목이 바뀔 때만 알림을 받고(IntersectionObserver), 그때 자리를 재서 지금 장면을 다시 정한다.
  // 한 번에 크게 건너뛰는 이동(맨 위로 가기 등)은 선을 걸치지 않을 수 있어서 스크롤이 끝날 때도 다시 정한다.
  useEffect(() => {
    const bar = ref.current;
    const nav = bar?.closest("nav");
    if (!bar || !nav) return;
    const sections = scenes.flatMap((scene) => {
      const element = document.getElementById(scene.id);
      return element ? [element] : [];
    });
    if (sections.length === 0) return;

    const firstTitle = sections[0].querySelector("h2") ?? sections[0];
    let observers: IntersectionObserver[] = [];
    const navBottom = () => (parseFloat(getComputedStyle(nav).top) || 0) + nav.offsetHeight;
    const lineY = () => navBottom() + bar.offsetHeight + LINE_BELOW;
    const pick = () => {
      const y = lineY();
      let found = -1;
      if (firstTitle.getBoundingClientRect().bottom > navBottom()) return setCurrent(found);
      sections.forEach((section, i) => {
        if (section.getBoundingClientRect().top <= y) found = i;
      });
      setCurrent(found);
    };
    // 화면에서 y 높이의 1px 선에 걸치는지만 보는 관찰자.
    // root 를 이 문서로 두어, 다른 페이지 안(iframe)에 들어가도 이 화면을 기준으로 잰다.
    const lineObserver = (y: number, targets: Element[]) => {
      const top = Math.round(y);
      const observer = new IntersectionObserver(pick, {
        root: document,
        rootMargin: `-${top}px 0px -${Math.max(0, window.innerHeight - top - 1)}px 0px`,
      });
      targets.forEach((target) => observer.observe(target));
      return observer;
    };
    const observe = () => {
      observers.forEach((observer) => observer.disconnect());
      observers = [lineObserver(lineY(), sections), lineObserver(navBottom(), [firstTitle])];
      pick();
    };

    observe();
    window.addEventListener("resize", observe);
    window.addEventListener("scrollend", pick);
    return () => {
      observers.forEach((observer) => observer.disconnect());
      window.removeEventListener("resize", observe);
      window.removeEventListener("scrollend", pick);
    };
  }, [scenes]);

  // 열려 있을 때 Esc 나 바깥을 누르면 닫는다.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const scene = scenes[current];
  const shown = Boolean(scene);
  // 맨 위로 올라가 줄이 사라지면 목록도 닫힌다.
  const expanded = open && shown;

  return (
    <div
      ref={ref}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      className={`absolute inset-x-0 top-full border-b border-apricot bg-paper ${shown ? "" : "invisible"}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 md:box-content md:px-8">
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setOpen((value) => !value)}
          className="flex min-h-12 w-full items-center gap-3 text-left"
        >
          <span className="sr-only">지금 보는 장면: </span>
          <span className="text-lg font-semibold text-ink">{scene?.title}</span>
          {scene?.years ? (
            <span className="font-serif text-base lining-nums text-shade">
              <span className="sr-only">찍은 해 </span>
              {scene.years}
            </span>
          ) : null}
          <span aria-hidden="true" className={`ml-auto inline-block text-shade ${expanded ? "rotate-180" : ""}`}>
            ▾
          </span>
        </button>
        <ul id={listId} hidden={!expanded} className="max-h-[60vh] overflow-y-auto border-t border-apricot py-1">
          {scenes.map((item, i) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={i === current ? "location" : undefined}
                onClick={() => {
                  setOpen(false);
                  setCurrent(i);
                }}
                className={`flex min-h-12 items-center gap-3 text-lg ${i === current ? "font-semibold text-ink" : "text-shade hover:text-ink"}`}
              >
                {item.title}
                {item.years ? <span className="font-serif text-base font-normal lining-nums text-shade">{item.years}</span> : null}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
