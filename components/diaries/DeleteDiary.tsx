"use client";

import Image from "next/image";
import { unstable_rethrow } from "next/navigation";
import { useId, useRef, useState, useTransition } from "react";
import { deleteDiaryAction } from "@/app/diaries/actions";
import { UnusedPhotosChoice } from "@/components/diaries/UnusedPhotosChoice";
import type { UnusedPhotos } from "@/lib/upload-options";

export type DeleteDiaryProps = {
  slug: string;
  title: string;
  date: string;
  cover: string;
  photoCount: number;
  /** 처음부터 있던 사진은 늘 사진첩에 남으므로 묻지 않는다. */
  canDeletePhotos: boolean;
};

/** 수정 화면 맨 아래의 "이 일기 삭제"와, 누르면 한 번 더 묻는 창. 어떤 일기인지 함께 보여준다. */
export function DeleteDiary({ slug, title, date, cover, photoCount, canDeletePhotos }: DeleteDiaryProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [photos, setPhotos] = useState<UnusedPhotos>("keep");
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  const close = () => {
    if (!pending) dialog.current?.close();
  };

  const remove = () =>
    startTransition(async () => {
      setMessage("");
      try {
        setMessage((await deleteDiaryAction(slug, photos)).message);
      } catch (error) {
        // 삭제한 뒤 목록으로 옮기는 신호는 Next 에 넘긴다.
        unstable_rethrow(error);
        setMessage("삭제하지 못했어요. 다시 눌러 주세요.");
      }
    });

  return (
    <>
      {/* 잘못 누르지 않게 저장과 떨어뜨리고, 버튼이 아닌 글자로 조용히 둔다. */}
      <p className="mt-5 text-center">
        <button
          type="button"
          onClick={() => dialog.current?.showModal()}
          className="press min-h-12 px-4 text-shade underline decoration-apricot decoration-2 underline-offset-[7px] hover:text-ink"
        >
          이 일기 삭제
        </button>
      </p>
      <dialog
        ref={dialog}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-text`}
        onCancel={(event) => {
          if (pending) event.preventDefault();
        }}
        // 창 안쪽은 아래 div 가 꽉 채우므로, dialog 자체를 누른 것은 어두운 바깥을 누른 것이다.
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        // 휴대폰은 엄지가 닿는 아래쪽에, 데스크톱은 가운데에 띄운다.
        className="mx-auto mb-[calc(1rem+env(safe-area-inset-bottom))] mt-auto w-[min(26rem,calc(100vw-2rem))] rounded-3xl bg-paper text-ink backdrop:bg-ink/60 md:my-auto"
      >
        <div className="p-6 md:p-8">
          <h2 id={`${id}-title`} className="text-[1.625rem] font-bold leading-tight tracking-[-0.02em]">
            이 일기를 삭제할까요?
          </h2>
          <div className="mt-4 grid grid-cols-[72px_1fr] items-center gap-4">
            <span className="relative block aspect-square overflow-hidden rounded-[3px] bg-honey">
              <Image src={cover} alt="" fill sizes="72px" className="object-cover" />
            </span>
            <span>
              <span className="block text-shade">{date}</span>
              <span className="block text-[1.25rem] font-semibold leading-snug">{title}</span>
            </span>
          </div>
          {canDeletePhotos ? (
            <UnusedPhotosChoice label={`사진 ${photoCount}장은 어떻게 할까요?`} value={photos} onChange={setPhotos} />
          ) : null}
          <p id={`${id}-text`} className="mt-4 text-shade">
            {canDeletePhotos ? "일기와 좋아요, 남긴 말은 삭제하면 되돌릴 수 없어요." : "일기와 좋아요, 남긴 말은 삭제하면 되돌릴 수 없어요. 사진은 사진첩에 남아요."}
          </p>
          <p role="alert" className="mt-3 font-semibold empty:hidden">
            {message}
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <button type="button" onClick={close} disabled={pending} className="btn-line px-4">
              취소
            </button>
            {/* 등록·저장과 헷갈리지 않게 삭제 버튼만 ink 로 채운다. */}
            <button
              type="button"
              onClick={remove}
              disabled={pending}
              className="btn border-ink bg-ink px-4 hover:border-shade hover:bg-shade disabled:opacity-60"
            >
              {pending ? "삭제하는 중" : "삭제"}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
