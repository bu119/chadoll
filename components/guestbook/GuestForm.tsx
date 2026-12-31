"use client";

import { useRef, useState, useTransition, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { addGuestEntryAction } from "@/app/guestbook/actions";
import { GuestFields } from "@/components/guestbook/GuestFields";

/** 처음에는 버튼 하나만 두고, 누르면 쓰는 칸을 펼친다. 남기고 나면 다시 접는다. */
export function GuestForm() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState({ nickname: "", message: "" });
  const [notice, setNotice] = useState("");
  const [pending, start] = useTransition();
  const opener = useRef<HTMLButtonElement>(null);

  function submit(event: FormEvent) {
    event.preventDefault();
    setNotice("");
    start(async () => {
      const result = await addGuestEntryAction(value).catch(() => ({ ok: false as const, message: "잘 안됐어요. 다시 눌러 주세요." }));
      if (!result.ok) {
        setNotice(result.message);
        return;
      }
      flushSync(() => {
        setValue({ ...value, message: "" });
        setNotice("차돌이가 잘 들었어요. 이 기기에서는 글을 수정하거나 지울 수 있어요.");
        setOpen(false);
      });
      opener.current?.focus({ preventScroll: true });
    });
  }

  return (
    <div>
      {open ? (
        <form onSubmit={submit}>
          <GuestFields value={value} onChange={setValue} autoFocus />
          <p className="mt-4 text-shade">누구나 볼 수 있으니 연락처는 적지 말아 주세요.</p>
          <button type="submit" disabled={pending} className="btn mt-5 w-full disabled:opacity-60">
            {pending ? "남기는 중" : "남기기"}
          </button>
        </form>
      ) : (
        <button
          ref={opener}
          type="button"
          onClick={() => {
            setNotice("");
            setOpen(true);
          }}
          className="btn w-full"
        >
          한마디 남기기
        </button>
      )}
      <p role="status" className="font-semibold not-empty:mt-4">
        {notice}
      </p>
    </div>
  );
}
