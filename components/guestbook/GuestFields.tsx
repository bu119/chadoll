"use client";

import { useId } from "react";
import type { GuestInput } from "@/lib/guest";
import { MAX_MESSAGE, MAX_NICKNAME } from "@/lib/guestbook-options";

/** 일기 쓰기·로그인의 칸과 같은 모양 */
const field = "min-h-14 w-full min-w-0 rounded-xl border border-shade bg-paper px-4 placeholder:text-shade";

/** 다른 게시판처럼 닉네임을 먼저, 한마디를 그 아래에 적는다. 글자 수는 거의 다 찼을 때만 보여준다. 새로 쓸 때와 고칠 때 같이 쓴다. */
export function GuestFields({ value, onChange, placeholder, autoFocus }: {
  value: GuestInput;
  onChange: (value: GuestInput) => void;
  /** 한마디 칸의 보기 글 */
  placeholder?: string;
  /** 열자마자 바로 쓸 칸 */
  autoFocus?: "nickname" | "message";
}) {
  const id = useId();

  return (
    <>
      <label htmlFor={`${id}-nickname`} className="block font-semibold">
        닉네임
      </label>
      <input
        id={`${id}-nickname`}
        required
        maxLength={MAX_NICKNAME}
        autoFocus={autoFocus === "nickname"}
        autoComplete="nickname"
        value={value.nickname}
        onChange={(event) => onChange({ ...value, nickname: event.target.value })}
        className={`${field} mt-2`}
      />
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <label htmlFor={`${id}-message`} className="font-semibold">
          한마디
        </label>
        {value.message.length >= MAX_MESSAGE - 50 ? (
          <span className="text-base text-shade">
            {value.message.length}/{MAX_MESSAGE}
          </span>
        ) : null}
      </div>
      <textarea
        id={`${id}-message`}
        required
        autoFocus={autoFocus === "message"}
        maxLength={MAX_MESSAGE}
        rows={3}
        placeholder={placeholder}
        value={value.message}
        onChange={(event) => onChange({ ...value, message: event.target.value })}
        className={`${field} mt-2 block resize-none py-3`}
      />
    </>
  );
}
