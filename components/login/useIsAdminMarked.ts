"use client";

import { useSyncExternalStore } from "react";
import { ADMIN_MARK } from "@/lib/upload-options";

const subscribe = () => () => {};
const isMarked = () => document.cookie.split("; ").includes(`${ADMIN_MARK}=1`);

/** 로그인한 보호자의 기기인지. 미리 만든 화면에서 표시 쿠키로 버튼을 보일지만 정한다. 권한은 서버가 따로 확인한다. */
export function useIsAdminMarked(): boolean {
  return useSyncExternalStore(subscribe, isMarked, () => false);
}
