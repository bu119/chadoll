"use client";

import { useId } from "react";
import type { GuestInput } from "@/lib/guestbook";
import { MAX_MESSAGE, MAX_NICKNAME } from "@/lib/guestbook-options";

const field = "w-full rounded-xl border border-shade bg-paper px-4";

/** 닉네임과 한마디 칸. 새로 쓸 때와 고칠 때 같이 쓴다. */
export function GuestFields({ value, onChange, autoFocus = false }: {
  value: GuestInput;
  onChange: (value: GuestInput) => void;
  autoFocus?: boolean;
}) {
  const id = useId();

  return (
    <>
      <label htmlFor={`${id}-nickname`} className="mb-2 block font-semibold">
        닉네임
      </label>
      <input
        id={`${id}-nickname`}
        required
        autoFocus={autoFocus}
        maxLength={MAX_NICKNAME}
        autoComplete="nickname"
        value={value.nickname}
        onChange={(event) => onChange({ ...value, nickname: event.target.value })}
        className={`${field} min-h-14`}
      />
      <div className="mb-2 mt-5 flex items-baseline justify-between gap-4">
        <label htmlFor={`${id}-message`} className="font-semibold">
          한마디
        </label>
        <span className="text-base text-shade">
          {value.message.length}/{MAX_MESSAGE}자
        </span>
      </div>
      <textarea
        id={`${id}-message`}
        required
        maxLength={MAX_MESSAGE}
        rows={3}
        placeholder="차돌아, 오늘 산책은 어땠어?"
        value={value.message}
        onChange={(event) => onChange({ ...value, message: event.target.value })}
        className={`${field} block resize-none py-3 placeholder:text-shade`}
      />
    </>
  );
}
