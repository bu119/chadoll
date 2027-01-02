"use client";

import { useRouter } from "next/navigation";
import { useRef } from "react";

type CancelEditProps = {
  /** 돌아갈 곳. 보던 사진이나 일기 */
  backTo: string;
  /** 저장하지 않은 것이 있으면 버릴지 한 번 묻는다. */
  changed: boolean;
  disabled: boolean;
  /** 고친 것을 되돌린다. Next 가 떠난 화면의 상태를 남겨 두므로 직접 되돌려야 한다. */
  onReset: () => void;
};

/** 수정 화면의 "취소". 저장 버튼 왼쪽에 둔다. */
export function CancelEdit({ backTo, changed, disabled, onReset }: CancelEditProps) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);

  const leave = () => {
    dialog.current?.close();
    onReset();
    router.push(backTo);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => (changed ? dialog.current?.showModal() : leave())}
        disabled={disabled}
        className="btn-line px-4"
      >
        취소
      </button>
      <dialog
        ref={dialog}
        aria-label="수정 취소"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        className="mx-auto mb-[calc(1rem+env(safe-area-inset-bottom))] mt-auto w-[min(26rem,calc(100vw-2rem))] rounded-3xl bg-paper text-ink backdrop:bg-ink/60 md:my-auto"
      >
        <div className="p-6 md:p-8">
          <h2 className="text-[1.625rem] font-bold leading-tight tracking-[-0.02em]">저장하지 않고 나갈까요?</h2>
          <p className="mt-3 text-shade">수정한 내용이 사라져요.</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <button type="button" onClick={() => dialog.current?.close()} className="btn-line px-4">
              계속 수정
            </button>
            <button type="button" onClick={leave} className="btn border-ink bg-ink px-4 hover:border-shade hover:bg-shade">
              나가기
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
