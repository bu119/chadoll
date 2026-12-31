"use client";

import { useEffect, useRef, useState } from "react";

/** 휴대폰은 공유 창을 열고, 공유 창이 없는 곳에서는 주소를 복사한다. */
export function ShareButton({ title }: { title: string }) {
  const [label, setLabel] = useState("일기 공유하기");
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const say = (text: string) => {
    setLabel(text);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setLabel("일기 공유하기"), 2200);
  };

  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}`;
    if (navigator.share) {
      // 공유 창을 그냥 닫으면 오류로 돌아오므로 조용히 넘어간다.
      await navigator.share({ title, url }).catch(() => undefined);
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      say("주소를 복사했어요");
    } catch {
      say("복사하지 못했어요");
    }
  };

  return (
    <button type="button" onClick={share} className="btn max-md:flex-1 max-md:px-2.5">
      <span aria-live="polite">{label}</span>
    </button>
  );
}
