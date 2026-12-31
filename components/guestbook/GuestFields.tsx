"use client";

import { useId } from "react";
import type { GuestInput } from "@/lib/guestbook";
import { MAX_MESSAGE, MAX_NICKNAME } from "@/lib/guestbook-options";

/** 한마디를 먼저 쓰고, 끝에 닉네임을 적는다. 글자 수는 거의 다 찼을 때만 보여준다. 새로 쓸 때와 고칠 때 같이 쓴다. */
export function GuestFields({ value, onChange, autoFocus = false }: {
  value: GuestInput;
  onChange: (value: GuestInput) => void;
  autoFocus?: boolean;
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
        className="mt-1.5 block w-full resize-none border-b border-shade bg-paper pb-2 text-[20px] leading-[1.6] placeholder:text-shade focus-visible:border-moss focus-visible:outline-hidden! focus-visible:shadow-[inset_0_-2px_0_var(--color-moss)]"
      />
      <div className="mt-5 flex items-center gap-4">
        <label htmlFor={`${id}-nickname`} className="shrink-0 font-semibold">
          닉네임
        </label>
        <input
          id={`${id}-nickname`}
          required
          maxLength={MAX_NICKNAME}
          autoComplete="nickname"
          value={value.nickname}
          onChange={(event) => onChange({ ...value, nickname: event.target.value })}
          className="min-h-12 w-full min-w-0 border-b border-shade bg-paper text-[20px] focus-visible:border-moss focus-visible:outline-hidden! focus-visible:shadow-[inset_0_-2px_0_var(--color-moss)]"
        />
      </div>
    </>
  );
}
