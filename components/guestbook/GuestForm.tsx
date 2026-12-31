"use client";

import { useState, useTransition, type FormEvent } from "react";
import { addGuestEntryAction } from "@/app/guestbook/actions";
import { GuestFields } from "@/components/guestbook/GuestFields";

export function GuestForm() {
  const [value, setValue] = useState({ nickname: "", message: "" });
  const [notice, setNotice] = useState("");
  const [pending, start] = useTransition();

  function submit(event: FormEvent) {
    event.preventDefault();
    setNotice("");
    start(async () => {
      const result = await addGuestEntryAction(value).catch(() => ({ ok: false as const, message: "잘 안됐어요. 다시 눌러 주세요." }));
      if (result.ok) setValue({ ...value, message: "" });
      setNotice(result.ok ? "차돌이가 잘 들었어요. 이 기기에서는 글을 수정하거나 지울 수 있어요." : result.message);
    });
  }

  return (
    <form onSubmit={submit}>
      <GuestFields value={value} onChange={setValue} />
      <p className="mt-4 text-shade">누구나 볼 수 있어요. 전화번호나 집 주소는 적지 말아 주세요.</p>
      <button type="submit" disabled={pending} className="btn mt-5 w-full disabled:opacity-60">
        {pending ? "남기는 중" : "남기기"}
      </button>
      <p role="status" className="font-semibold not-empty:mt-4">
        {notice}
      </p>
    </form>
  );
}
