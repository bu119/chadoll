"use server";

import { updateTag } from "next/cache";
import { GuestError } from "@/lib/guest";
import { setLike } from "@/lib/likes";
import type { LikeKind } from "@/lib/likes-options";

/** 실패하면 버튼에 잠깐 보여 줄 짧은 말을 돌려준다. */
export async function setLikeAction(kind: LikeKind, id: string, on: boolean): Promise<{ ok: true } | { ok: false; message: string }> {
  try {
    await setLike(kind, id, on);
  } catch (error) {
    if (error instanceof GuestError) return { ok: false, message: error.message };
    console.error(error);
    return { ok: false, message: "다시 눌러 주세요" };
  }
  updateTag("likes");
  return { ok: true };
}
