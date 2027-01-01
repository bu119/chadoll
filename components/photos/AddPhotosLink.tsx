"use client";

import Link from "next/link";
import { useIsAdminMarked } from "@/components/login/useIsAdminMarked";

/** 로그인한 보호자에게만 보이는 "사진 올리기". 사진첩을 보다가 바로 올릴 수 있게 한다. */
export function AddPhotosLink() {
  if (!useIsAdminMarked()) return null;
  return (
    <Link href="/photos/new" prefetch={false} className="btn-small">
      사진 올리기
    </Link>
  );
}
