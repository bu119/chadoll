"use client";

import Link from "next/link";
import { useIsAdminMarked } from "@/components/login/useIsAdminMarked";

/** 로그인한 보호자에게만 보이는 작은 버튼. 일기장과 사진첩을 보다가 바로 쓰고 올릴 수 있게 한다. */
export function AdminLink({ href, children }: { href: string; children: string }) {
  if (!useIsAdminMarked()) return null;
  return (
    <Link href={href} prefetch={false} className="btn-small shrink-0">
      {children}
    </Link>
  );
}
