"use client";

import { useId } from "react";
import type { GuestInput } from "@/lib/guestbook";
import { MAX_MESSAGE, MAX_NICKNAME } from "@/lib/guestbook-options";

/** 편지지처럼 줄 위에 한마디를 쓰고, 끝에 닉네임을 적는다. 새로 쓸 때와 고칠 때 같이 쓴다. */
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
        <span className="text-base text-shade">
          {value.message.length}/{MAX_MESSAGE}
        </span>
      </div>
      <textarea
        id={`${id}-message`}
        required
        autoFocus={autoFocus}
        maxLength={MAX_MESSAGE}
        rows={4}
        placeholder="차돌아, 오늘 산책은 어땠어?"
        value={value.message}
        onChange={(event) => onChange({ ...value, message: event.target.value })}
        className="letter-lines mt-1.5 block w-full resize-none rounded-[3px] bg-paper text-[20px] outline-offset-4 placeholder:text-shade focus-visible:outline-2"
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
          className="min-h-12 w-full min-w-0 border-b border-shade bg-paper text-[20px] focus-visible:outline-2"
        />
      </div>
    </>
  );
}
