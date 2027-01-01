"use client";

import Link from "next/link";
import { DeleteDiary, type DeleteDiaryProps } from "@/components/diaries/DeleteDiary";
import { useIsAdminMarked } from "@/components/login/useIsAdminMarked";

/** 로그인한 보호자에게만 보이는 "수정", "삭제". 일기 화면은 미리 만들어 두므로 표시 쿠키로 브라우저에서 정한다. */
export function AdminButtons(diary: DeleteDiaryProps) {
  const marked = useIsAdminMarked();
  if (!marked) return null;
  return (
    <div className="flex gap-2">
      <Link href={`/diaries/${diary.slug}/edit`} prefetch={false} className="btn-small">
        수정
      </Link>
      <DeleteDiary {...diary} />
    </div>
  );
}
