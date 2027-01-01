"use client";

import { useState, useTransition, type FormEvent } from "react";
import type { GuestResult } from "@/app/guestbook/actions";
import { GuestFields } from "@/components/guestbook/GuestFields";
import type { GuestInput } from "@/lib/guest";

type GuestFormProps = {
  add: (input: GuestInput) => Promise<GuestResult>;
  placeholder: string;
  /** 눌러서 펼친 칸이면 바로 쓸 수 있게 닉네임 칸에 초점을 둔다. */
  autoFocus?: boolean;
};

/** 닉네임과 한마디를 남기는 칸. 방명록과 일기에서 같이 쓴다. */
export function GuestForm({ add, placeholder, autoFocus = false }: GuestFormProps) {
  const [value, setValue] = useState({ nickname: "", message: "" });
  const [notice, setNotice] = useState("");
  const [pending, start] = useTransition();

  function submit(event: FormEvent) {
    event.preventDefault();
    if (pending) return;
    setNotice("");
    start(async () => {
      const result = await add(value).catch(() => ({ ok: false as const, message: "잘 안됐어요. 다시 눌러 주세요." }));
      if (result.ok) setValue({ ...value, message: "" });
      setNotice(result.ok ? "차돌이가 잘 들었어요. 이 기기에서는 글을 수정하거나 삭제할 수 있어요." : result.message);
    });
  }

  return (
    <form onSubmit={submit}>
      <GuestFields value={value} onChange={setValue} placeholder={placeholder} autoFocus={autoFocus ? "nickname" : undefined} />
      <p className="mt-3 text-base text-shade">누구나 볼 수 있으니 연락처는 적지 말아 주세요.</p>
      {/* disabled 로 막으면 누른 버튼에서 초점이 사라지므로 aria-disabled 로 알린다. */}
      <button type="submit" aria-disabled={pending} className="btn mt-4 w-full aria-disabled:opacity-60">
        {pending ? "남기는 중" : "남기기"}
      </button>
      <p role="status" className="font-semibold not-empty:mt-4">
        {notice}
      </p>
    </form>
  );
}
