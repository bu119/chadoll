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
  const [inView, setInView] = useState(false);

  const autoplayOn = hydrated && !reducedMotion && !stopped;
  const running = autoplayOn && !hovered && !focused && inView && pageVisible;

  // 화면 안에 있을 때만 넘긴다.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), { threshold: 0.3 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // 끌어서 넘기면 이번 방문 동안 저절로 넘기지 않는다.
  useEffect(() => {
    if (!api) return;
    const stop = () => setStopped(true);
    api.on("pointerDown", stop);
    return () => {
      api.off("pointerDown", stop);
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
      className={className}
      onKeyDown={onKeyDown}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      // 키보드로 들어온 초점만 센다(마우스로 단추를 누른 뒤 초점이 남아 멈춰 있지 않게).
      onFocus={(event) => event.target.matches(":focus-visible") && setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div ref={viewportRef} className="overflow-hidden">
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

      <div className="mt-6 flex items-center justify-between gap-2">
        {/* 휴대폰: 점. 360px 화면에서도 한 줄에 들어가게 누르는 칸은 폭 44px·높이 48px, 첫 점은 글줄 왼쪽에 맞춘다. */}
        <div className="-ml-2.5 flex md:hidden">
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
        <div className="hidden items-center gap-3 md:flex">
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

        {/* 움직임 줄이기 설정이면 저절로 넘기지 않으니 단추도 두지 않는다. */}
        {hydrated && !reducedMotion ? (
          <button
            type="button"
            aria-label={autoplayOn ? "저절로 넘기기 멈추기" : "저절로 넘기기 다시 시작"}
            onClick={() => setStopped((value) => !value)}
            className={controlButton}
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
          </button>
        ) : null}
      </div>
    </div>
  );
}
