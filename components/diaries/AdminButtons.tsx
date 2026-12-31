"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { DeleteDiary, type DeleteDiaryProps } from "@/components/diaries/DeleteDiary";
import { ADMIN_MARK } from "@/lib/upload-options";

const subscribe = () => () => {};
const isMarked = () => document.cookie.split("; ").includes(`${ADMIN_MARK}=1`);

/** 로그인한 누나에게만 보이는 "수정", "삭제". 일기 화면은 미리 만들어 두므로 표시 쿠키로 브라우저에서 정한다. */
export function AdminButtons(diary: DeleteDiaryProps) {
  const marked = useSyncExternalStore(subscribe, isMarked, () => false);
  if (!marked) return null;
  return (
    <div className="flex gap-2">
      <Link href={`/diaries/${diary.slug}/edit`} prefetch={false} className="btn-line min-h-12 px-5">
        수정
      </Link>
      <DeleteDiary {...diary} />
    </div>
  );
}
