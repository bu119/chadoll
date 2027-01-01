"use client";

import { useEffect, useRef, useState } from "react";
import { likeKey, toggleLike, useReactions } from "@/components/likes/reactions";
import type { LikeKind } from "@/lib/likes-options";

const tones = {
  /** 일기 끝: 한 줄을 다 쓰는 테두리 버튼. 누르면 honey 바탕에 moss 하트 */
  light: { button: "btn-line w-full aria-pressed:bg-honey", heart: "text-ink group-aria-pressed:text-moss", count: "" },
  /** 사진 크게 보기(ink 바탕): 사진보다 튀지 않게 테두리 없이 둔다. */
  dark: {
    button: "press -ml-2 inline-flex min-h-12 items-center gap-2.5 rounded-full px-2 focus-visible:outline-apricot",
    heart: "text-paper group-aria-pressed:text-apricot",
    count: "text-apricot",
  },
};

/** 좋아요. 한 기기에서 한 번이고, 다시 누르면 취소된다. 로그인은 없다. */
export function LikeButton({ kind, id, tone }: { kind: LikeKind; id: string; tone: keyof typeof tones }) {
  const { counts, liked } = useReactions();
  // 사진을 넘겨도 버튼은 그대로 두어 초점을 지키므로, 어느 것에 대한 말과 움직임인지 함께 적는다.
  const [failed, setFailed] = useState({ key: "", message: "" });
  const [popped, setPopped] = useState("");
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const key = likeKey(kind, id);
  const on = liked.includes(key);
  const count = counts[key] ?? 0;
  const style = tones[tone];
  const notice = failed.key === key ? failed.message : "";

  const toggle = async () => {
    setFailed({ key: "", message: "" });
    // 눌러서 켤 때만 하트가 살짝 커졌다 돌아온다. 이미 눌러 둔 하트는 가만히 있는다.
    setPopped(on ? "" : key);
    const message = await toggleLike(kind, id);
    if (!message) return;
    setFailed({ key, message });
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setFailed({ key: "", message: "" }), 2600);
  };

  return (
    <button type="button" aria-pressed={on} onClick={toggle} className={`group ${style.button}`}>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`size-6 shrink-0 fill-none stroke-current group-aria-pressed:fill-current ${style.heart} ${on && popped === key ? "motion-safe:animate-heart" : ""}`}
        strokeWidth="1.7"
        strokeLinejoin="round"
      >
        <path d="M12 20.2C5.6 15.6 3 12.4 3 8.9 3 6.2 5.1 4.2 7.6 4.2c1.8 0 3.4 1 4.4 2.7 1-1.7 2.6-2.7 4.4-2.7C18.9 4.2 21 6.2 21 8.9c0 3.5-2.6 6.7-9 11.3Z" />
      </svg>
      <span className="font-semibold">
        <span role="status">{notice}</span>
        {notice ? null : "좋아요"}
      </span>
      {count > 0 && !notice ? (
        <span className={`font-serif text-[1.1875rem] font-normal lining-nums tabular-nums ${style.count}`}>{count.toLocaleString("ko-KR")}</span>
      ) : null}
    </button>
  );
}
