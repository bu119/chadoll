"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "@/components/ui/ArrowUp";

/** 화면 몇 개만큼 내려온 뒤부터 보일지 */
const SCREENS = 2;
/** 손가락 떨림으로 깜빡이지 않게, 이보다 짧은 움직임은 방향으로 치지 않는다. (px) */
const MIN_MOVE = 8;

/**
 * 긴 페이지(홈, 소개, 일기 목록, 사진)의 "맨 위로" 버튼.
 * 사진을 가리지 않게 내려가며 볼 때는 숨고, 위로 올리기 시작하면 나온다. 푸터가 보이면 거기 "맨 위로"가 있으니 숨는다.
 */
export function ToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      const footer = document.querySelector("footer");
      const footerInView = footer !== null && footer.getBoundingClientRect().top < window.innerHeight;
      if (y < window.innerHeight * SCREENS || footerInView) {
        last = y;
        setShown(false);
        return;
      }
      if (Math.abs(y - last) < MIN_MOVE) return;
      setShown(y < last);
      last = y;
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      // 다른 화면에 갔다 돌아왔을 때 버튼이 남아 있지 않게 한다.
      setShown(false);
    };
  }, []);

  // 긴 목록이 휙휙 지나가지 않도록 움직임 없이 바로 옮긴다.
  function goTop() {
    window.scrollTo({ top: 0, behavior: "instant" });
    // 버튼이 사라지므로 키보드와 화면 읽기 프로그램은 페이지 제목부터 이어 가게 한다.
    // 방금 떠난 화면이 숨은 채 남아 있을 수 있으니 보이는 제목을 고른다.
    const title = [...document.querySelectorAll<HTMLElement>("main h1")].find((item) => item.offsetParent !== null);
    title?.setAttribute("tabindex", "-1");
    title?.focus({ preventScroll: true });
  }

  if (!shown) return null;
  return (
    <button
      type="button"
      onClick={goTop}
      aria-label="맨 위로"
      className="press fixed right-5 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-10 flex size-[52px] items-center justify-center rounded-full border-[1.5px] border-apricot bg-paper text-ink hover:bg-honey md:right-10 md:bottom-10"
    >
      <ArrowUp className="size-6" />
    </button>
  );
}
