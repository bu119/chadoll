"use client";

import { useEffect, useRef } from "react";

type CountUpProps = {
  value: number;
  className?: string;
  /** 세기 시작할 때(0 으로 바꿀 때). 세지 않는 경우에는 부르지 않는다. */
  onStart?: () => void;
  /** 다 셌을 때. 세는 도중에 멈춰도(값이 바뀌거나 사라질 때) 부른다. */
  onDone?: () => void;
};

/** 0 에서 목표 숫자까지 올라가는 시간 */
const DURATION_MS = 1200;

const format = (value: number) => value.toLocaleString("ko-KR");

/** 처음엔 빠르게, 끝에서 천천히 */
const easeOut = (t: number) => 1 - (1 - t) ** 3;

/**
 * 화면에 들어오면 0 에서 value 까지 세어 올라가는 숫자(약 1.2초, 한 번만).
 * - 서버 HTML은 최종 숫자라 JS가 없어도 맞는 숫자가 보인다.
 * - 움직임 줄이기 설정이거나, 처음 열었을 때 이미 화면 안에 있으면 세지 않고 최종 숫자를 그대로 둔다.
 * - 세는 동안 바뀌는 글자는 화면 읽기 프로그램에 숨기고, 최종 숫자만 따로 읽어 준다.
 * 숫자 폭이 흔들리지 않게 쓰는 쪽에서 tabular-nums 를 준다.
 * 세기 시작·끝을 onStart·onDone 으로 알린다(DAYS 리드줄이 다 센 뒤에 그려진다).
 */
export function CountUp({ value, className = "", onStart, onDone }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const callbacks = useRef({ onStart, onDone });
  useEffect(() => {
    callbacks.current = { onStart, onDone };
  });

  useEffect(() => {
    const element = ref.current;
    // React 가 그린 글자 자리. 세는 동안 이 글자만 바꾸고, React 가 다시 그리면 최종 숫자로 돌아간다.
    const text = element?.firstChild;
    if (!element || !(text instanceof Text)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    text.nodeValue = format(0);
    callbacks.current.onStart?.();
    let frame = 0;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      callbacks.current.onDone?.();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / DURATION_MS, 1);
          text.nodeValue = format(Math.round(value * easeOut(t)));
          if (t < 1) frame = requestAnimationFrame(tick);
          else finish();
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      text.nodeValue = format(value);
      finish();
    };
  }, [value]);

  return (
    <>
      <span ref={ref} aria-hidden="true" className={className}>
        {format(value)}
      </span>
      <span className="sr-only">{format(value)}</span>
    </>
  );
}
