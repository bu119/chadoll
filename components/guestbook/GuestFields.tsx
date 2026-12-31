"use client";

import { useId, type ReactNode } from "react";
import type { GuestInput } from "@/lib/guestbook";
import { MAX_MESSAGE, MAX_NICKNAME } from "@/lib/guestbook-options";

/** 일기 쓰기·로그인의 칸과 같은 모양 */
const field = "min-h-14 w-full min-w-0 rounded-xl border border-shade bg-paper px-4 placeholder:text-shade";

/** 한마디를 먼저 쓰고, 끝에 닉네임을 적는다. 글자 수는 거의 다 찼을 때만 보여준다. 새로 쓸 때와 고칠 때 같이 쓴다. */
export function GuestFields({ value, onChange, autoFocus = false, action }: {
  value: GuestInput;
  onChange: (value: GuestInput) => void;
  autoFocus?: boolean;
  /** 닉네임 칸 옆에 둘 버튼 */
  action?: ReactNode;
}) {
  const id = useId();

  return (
    <>
      <div className="flex items-baseline justify-between gap-4">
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
        autoFocus={autoFocus}
        maxLength={MAX_MESSAGE}
        rows={3}
        placeholder="차돌아, 오늘 산책은 어땠어?"
        value={value.message}
        onChange={(event) => onChange({ ...value, message: event.target.value })}
        className={`${field} mt-2 block resize-none py-3`}
      />
      <label htmlFor={`${id}-nickname`} className="mt-4 block font-semibold">
        닉네임
      </label>
      <div className="mt-2 flex gap-3">
        <input
          id={`${id}-nickname`}
          required
          maxLength={MAX_NICKNAME}
          autoComplete="nickname"
          value={value.nickname}
          onChange={(event) => onChange({ ...value, nickname: event.target.value })}
          className={field}
        />
        {action}
      </div>
    </>
  );
}
