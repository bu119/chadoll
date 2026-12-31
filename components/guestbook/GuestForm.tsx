"use client";

import { useRef, useState, useTransition, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { addGuestEntryAction } from "@/app/guestbook/actions";
import { GuestFields } from "@/components/guestbook/GuestFields";

/** 처음에는 한 줄만 보여 다른 친구들의 글이 첫 화면에 들어오게 하고, 누르면 편지지를 펼친다. 남기고 나면 다시 접는다. */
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
          <p className="mt-4 text-shade">누구나 볼 수 있어요. 전화번호나 집 주소는 적지 말아 주세요.</p>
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
          className="group flex w-full items-end gap-4 rounded-[3px] text-left outline-offset-4"
        >
          <span className="sr-only">한마디 쓰기: </span>
          <span className="flex-1 border-b border-apricot pb-1 text-[20px] text-shade">차돌아, 안녕!</span>
          <span aria-hidden="true" className="btn min-h-12 px-6 group-hover:border-ink group-hover:bg-ink">
            쓰기
          </span>
        </button>
      )}
      <p role="status" className="font-semibold not-empty:mt-4">
        {notice}
      </p>
    </div>
  );
}
