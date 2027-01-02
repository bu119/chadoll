"use client";

import Image from "next/image";
import { unstable_rethrow } from "next/navigation";
import { useRef, useState, useTransition, type FormEvent } from "react";
import { deletePhotoAction, updatePhotoAction } from "@/app/photos/actions";
import { CancelEdit } from "@/components/ui/CancelEdit";
import { Choice } from "@/components/ui/Choice";
import { DateField } from "@/components/ui/DateField";
import type { EditablePhoto } from "@/lib/photo-upload";
import { topicProblem, uploadTopics } from "@/lib/upload-options";

/** 올린 사진의 주제와 찍은 날을 고치거나 삭제한다. */
export function PhotoEditForm({ photo, backTo }: { photo: EditablePhoto; backTo: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [topic, setTopic] = useState(photo.topic);
  const [taken, setTaken] = useState(photo.taken);
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  /** 성공하면 Next 가 다른 화면으로 옮긴다. 돌아온 값이 있으면 실패다. */
  const run = (action: () => Promise<{ message: string }>, failed: string) =>
    startTransition(async () => {
      setMessage("");
      try {
        setMessage((await action()).message);
      } catch (error) {
        unstable_rethrow(error);
        setMessage(failed);
      }
    });

  const save = (event: FormEvent) => {
    event.preventDefault();
    const problem = topicProblem(topic, [taken]);
    setMessage(problem);
    if (problem) return;
    run(() => updatePhotoAction(photo.id, { topic, taken }), "저장하지 못했어요. 다시 눌러 주세요.");
  };

  const reset = () => {
    setTopic(photo.topic);
    setTaken(photo.taken);
    setMessage("");
  };

  const close = () => {
    if (!pending) dialog.current?.close();
  };

  return (
    <form onSubmit={save}>
      <h1 className="text-[2.375rem] font-bold leading-tight tracking-[-0.03em]">사진 수정</h1>
      <div className="relative mt-5 aspect-[3/4] w-32">
        <Image src={photo.src} alt="수정할 사진" fill sizes="128px" className="rounded-[3px] object-cover" />
      </div>

      <label htmlFor="taken" className="mb-2 mt-6 block font-semibold">
        찍은 날
      </label>
      <DateField id="taken" value={taken} onChange={setTaken} />

      <fieldset className="mt-7">
        <legend className="mb-2 block font-semibold">사진첩 어디에 둘까요?</legend>
        <div className="flex flex-wrap gap-2">
          {uploadTopics.map((item) => (
            <Choice key={item.id} name="topic" value={item.id} current={topic === item.id} onChange={setTopic}>
              {item.title}
            </Choice>
          ))}
        </div>
      </fieldset>

      <p role="alert" className="mt-6 font-semibold empty:hidden">
        {message}
      </p>
      <div className="mt-8 grid grid-cols-2 gap-3">
        <CancelEdit
          backTo={backTo}
          changed={topic !== photo.topic || taken !== photo.taken}
          disabled={pending}
          onReset={reset}
        />
        <button type="submit" disabled={pending} className="btn px-4 disabled:opacity-60">
          {pending ? "저장하는 중" : "저장"}
        </button>
      </div>
      {/* 잘못 누르지 않게 저장과 떨어뜨리고, 버튼이 아닌 글자로 조용히 둔다. */}
      <p className="mt-5 text-center">
        <button
          type="button"
          onClick={() => {
            setMessage("");
            dialog.current?.showModal();
          }}
          disabled={pending}
          className="press min-h-12 px-4 text-shade underline decoration-apricot decoration-2 underline-offset-[7px] hover:text-ink"
        >
          이 사진 삭제
        </button>
      </p>

      <dialog
        ref={dialog}
        aria-label="사진 삭제"
        onCancel={(event) => {
          if (pending) event.preventDefault();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="mx-auto mb-[calc(1rem+env(safe-area-inset-bottom))] mt-auto w-[min(26rem,calc(100vw-2rem))] rounded-3xl bg-paper text-ink backdrop:bg-ink/60 md:my-auto"
      >
        <div className="p-6 md:p-8">
          <h2 className="text-[1.625rem] font-bold leading-tight tracking-[-0.02em]">이 사진을 삭제할까요?</h2>
          <div className="mt-4 grid grid-cols-[72px_1fr] items-center gap-4">
            <span className="relative block aspect-[3/4]">
              <Image src={photo.src} alt="" fill sizes="72px" className="rounded-[3px] object-cover" />
            </span>
            <p className="text-shade">
              사진첩에서 사라져요.
              <br />
              되돌릴 수 없어요.
            </p>
          </div>
          <p role="alert" className="mt-3 font-semibold empty:hidden">
            {message}
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <button type="button" onClick={close} disabled={pending} className="btn-line px-4">
              취소
            </button>
            <button
              type="button"
              onClick={() => run(() => deletePhotoAction(photo.id), "삭제하지 못했어요. 다시 눌러 주세요.")}
              disabled={pending}
              className="btn border-ink bg-ink px-4 hover:border-shade hover:bg-shade disabled:opacity-60"
            >
              {pending ? "삭제하는 중" : "삭제"}
            </button>
          </div>
        </div>
      </dialog>
    </form>
  );
}
