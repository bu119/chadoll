"use client";

import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";

/** 저절로 넘어가는 간격 */
const AUTOPLAY_MS = 5500;

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function subscribeVisibility(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

const noopSubscribe = () => () => {};

/** Embla 의 지금 칸 번호·칸 수를 React 상태처럼 읽는다. */
function useEmblaSnapshot(api: EmblaCarouselType | undefined) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!api) return () => {};
      api.on("select", onChange).on("reInit", onChange);
      return () => {
        api.off("select", onChange).off("reInit", onChange);
      };
    },
    [api],
  );
  const selected = useSyncExternalStore(subscribe, () => api?.selectedScrollSnap() ?? 0, () => 0);
  const count = useSyncExternalStore(subscribe, () => api?.scrollSnapList().length ?? 0, () => 0);
  return { selected, count };
}

type CarouselProps = {
  /** 화면 읽기 프로그램이 읽는 이름 (예: "차돌이 소개") */
  label: string;
  slides: ReactNode[];
  /** 한 칸의 너비. 예: "basis-[85%] sm:basis-1/2 lg:basis-1/3" */
  slideClassName: string;
  className?: string;
};

/**
 * 홈 캐러셀(ABOUT 카드, MOMENTS 사진)이 함께 쓰는 틀.
 * - 끝없이 이어지고 5.5초마다 저절로 넘어간다.
 * - 저절로 넘김을 잠시 멈추는 때: 마우스를 올렸을 때, 안쪽에 키보드 초점이 있을 때, 화면 밖에 있을 때, 다른 탭을 볼 때.
 * - 직접 넘기면(끌기, 앞뒤 단추, 점, 방향키) 이번 방문 동안은 저절로 넘기지 않는다. 재생 단추로 다시 켤 수 있다.
 * - 움직임 줄이기 설정이면 저절로 넘기지 않는다.
 * - 끌어서 넘긴 뒤의 클릭은 Embla 가 막는다(끌기 문턱 넘으면 클릭 무시).
 * - 사진은 next/image 기본값(lazy)이라 화면 가까이 온 칸만 불러온다.
 */
export function Carousel({ label, slides, slideClassName, className = "" }: CarouselProps) {
  const [viewportRef, api] = useEmblaCarousel({ loop: true, align: "start" });
  const { selected, count } = useEmblaSnapshot(api);
  const rootRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => true,
  );
  const pageVisible = useSyncExternalStore(subscribeVisibility, () => document.visibilityState === "visible", () => false);
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);

  const [stopped, setStopped] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pressed, setPressed] = useState(false);
  /** 손가락·마우스로 누르고 있는지. 누른 채 칸이 바뀌었을 때만 "직접 넘겼다"고 본다. */
  const pointerDownRef = useRef(false);
  const [inView, setInView] = useState(false);

  const autoplayOn = hydrated && !reducedMotion && !stopped;
  const running = autoplayOn && !hovered && !focused && !pressed && inView && pageVisible;

  // 화면 안에 있을 때만 넘긴다.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), { threshold: 0.3 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // 누르고 있는 동안은 잠깐 멈춘다. 끌어서 다른 칸으로 넘겼을 때만 이번 방문 동안 저절로 넘기지 않는다.
  // 누르기만 했거나 화면을 위아래로 내리다 스친 것은 칸이 바뀌지 않으니 무시한다.
  // (Embla 는 손을 뗄 때 칸이 바뀌면 select 를 먼저 보내고 pointerUp 을 보낸다.)
  useEffect(() => {
    if (!api) return;
    const onDown = () => {
      pointerDownRef.current = true;
      setPressed(true);
    };
    const onSelect = () => {
      if (pointerDownRef.current) setStopped(true);
    };
    const onUp = () => {
      pointerDownRef.current = false;
      setPressed(false);
    };
    api.on("pointerDown", onDown).on("select", onSelect).on("pointerUp", onUp);
    return () => {
      api.off("pointerDown", onDown).off("select", onSelect).off("pointerUp", onUp);
    };
  }, [api]);

  // 칸이 바뀔 때마다 타이머를 새로 건다.
  useEffect(() => {
    if (!api || !running) return;
    const timer = window.setTimeout(() => api.scrollNext(), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [api, running, selected]);

  const go = (move: (api: EmblaCarouselType) => void) => {
    if (!api) return;
    setStopped(true);
    move(api);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go((a) => a.scrollPrev());
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      go((a) => a.scrollNext());
    }
  };

  const controlButton =
    "flex size-12 items-center justify-center rounded-full border border-line text-cocoa transition-colors hover:border-cocoa focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoa";

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      // 휴대폰: 멈춤 단추는 카드 위 오른쪽, 점은 카드 아래. 태블릿·데스크톱: 카드 아래 한 줄(앞뒤 단추 … 멈춤 단추).
      className={`grid grid-cols-[1fr_auto] items-center ${className}`}
      onKeyDown={onKeyDown}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      // 키보드로 들어온 초점만 센다(마우스로 단추를 누른 뒤 초점이 남아 멈춰 있지 않게).
      onFocus={(event) => event.target.matches(":focus-visible") && setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div ref={viewportRef} className="col-span-2 row-start-2 overflow-hidden">
        {/* 저절로 넘어가는 동안에는 바뀔 때마다 읽지 않는다. */}
        <div className="-ml-4 flex touch-pan-y sm:-ml-6" aria-live={running ? "off" : "polite"}>
          {slides.map((slide, index) => (
            <div
              key={index}
              role="group"
              aria-roledescription="slide"
              aria-label={`${slides.length}개 중 ${index + 1}번째`}
              className={`min-w-0 shrink-0 grow-0 pl-4 sm:pl-6 ${slideClassName}`}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

        {/* 휴대폰: 점. 누르는 칸은 폭 44px·높이 48px, 첫 점은 글줄 왼쪽에 맞춘다. */}
        <div className="col-start-1 row-start-3 mt-6 -ml-2.5 flex md:hidden">
          {Array.from({ length: count }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`${index + 1}번째로 가기`}
              aria-current={index === selected ? "true" : undefined}
              onClick={() => go((a) => a.scrollTo(index))}
              className="flex h-12 w-11 items-center justify-center"
            >
              <span
                aria-hidden="true"
                className={`block h-2 rounded-full transition-all duration-300 ${index === selected ? "w-6 bg-cocoa" : "w-2 bg-greige"}`}
              />
            </button>
          ))}
        </div>

        {/* 태블릿·데스크톱: 앞뒤 단추와 몇 번째인지 */}
        <div className="col-start-1 row-start-3 mt-6 hidden items-center gap-3 md:flex">
          <button type="button" aria-label="이전" onClick={() => go((a) => a.scrollPrev())} className={controlButton}>
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" aria-label="다음" onClick={() => go((a) => a.scrollNext())} className={controlButton}>
            <span aria-hidden="true">→</span>
          </button>
          {count > 0 ? (
            <p className="ml-3 font-serif text-base lining-nums tabular-nums tracking-[0.12em] text-brown">
              {String(selected + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </p>
          ) : null}
        </div>

        {/* 움직임 줄이기 설정이면 저절로 넘기지 않으니 단추도 두지 않는다. 무엇을 하는 단추인지 글자로도 알린다. */}
        {hydrated && !reducedMotion ? (
          <button
            type="button"
            onClick={() => setStopped((value) => !value)}
            className="col-start-2 row-start-1 mb-4 flex min-h-12 items-center gap-2 justify-self-end whitespace-nowrap rounded-full border border-line px-4 text-base text-cocoa transition-colors hover:border-cocoa focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoa md:row-start-3 md:mb-0 md:mt-6"
          >
            {autoplayOn ? (
              <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-current">
                <rect x="3.5" y="2.5" width="3" height="11" rx="0.5" />
                <rect x="9.5" y="2.5" width="3" height="11" rx="0.5" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-current">
                <path d="M4.5 2.8v10.4a.6.6 0 0 0 .9.5l8.2-5.2a.6.6 0 0 0 0-1L5.4 2.3a.6.6 0 0 0-.9.5Z" />
              </svg>
            )}
            {/* 보이는 글자는 짧게, 화면 읽기 프로그램에는 무엇을 멈추는지까지 읽어 준다. */}
            {autoplayOn ? (
              <span>
                <span className="sr-only">저절로 넘기기 </span>멈춤
              </span>
            ) : (
              <span>
                <span className="sr-only">저절로 </span>넘기기
              </span>
            )}
          </button>
        ) : null}
    </div>
  );
}
