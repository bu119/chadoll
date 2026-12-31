"use client";

import { useEffect, useId, useRef } from "react";
import type { GuestEntry } from "@/lib/guestbook";

type DeleteDialogProps = {
  entry: GuestEntry;
  pending: boolean;
  /** 지우지 못했을 때의 이유 */
  notice: string;
  onDelete: () => void;
  onClose: () => void;
};

/** 지우기 전에 한 번 더 묻는 창. 어떤 글인지 함께 보여준다. 닫히면 브라우저가 "지우기" 버튼으로 초점을 돌려준다. */
export function DeleteDialog({ entry, pending, notice, onDelete, onClose }: DeleteDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  const close = () => {
    if (!pending) ref.current?.close();
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-text`}
      onClose={onClose}
      onCancel={(event) => {
        if (pending) event.preventDefault();
      }}
      // 창 안쪽은 아래 div 가 꽉 채우므로, dialog 자체를 누른 것은 어두운 바깥을 누른 것이다.
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="m-auto w-[min(26rem,calc(100vw-2.5rem))] rounded-2xl bg-paper text-ink backdrop:bg-ink/60"
    >
      <div className="p-6 md:p-7">
        <h3 id={`${id}-title`} className="text-2xl font-bold tracking-[-0.02em]">
          이 글을 지울까요?
        </h3>
        <p id={`${id}-text`} className="mt-1.5 text-shade">
          지우면 되돌릴 수 없어요.
        </p>
        <div className="mt-5 border-y border-apricot py-4">
          <p className="font-semibold">{entry.nickname}</p>
          <p className="mt-0.5 line-clamp-3 [overflow-wrap:anywhere]">{entry.message}</p>
        </div>
        {notice ? (
          <p role="alert" className="mt-4 font-semibold">
            {notice}
          </p>
        ) : null}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button type="button" onClick={close} disabled={pending} className="btn-line px-4">
            취소
          </button>
          <button type="button" onClick={onDelete} disabled={pending} className="btn px-4 disabled:opacity-60">
            {pending ? "지우는 중" : "지우기"}
          </button>
        </div>
      </div>
    </dialog>
  );
}
