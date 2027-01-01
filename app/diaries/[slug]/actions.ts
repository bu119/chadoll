"use server";

import { updateTag } from "next/cache";
import type { GuestResult } from "@/app/guestbook/actions";
import { addComment, commentsTag, deleteComment, editComment } from "@/lib/comments";
import { GuestError, type GuestInput } from "@/lib/guest";

/** work 는 글이 바뀐 일기의 주소를 돌려준다. 그 일기만 새로 만든다. */
async function run(work: () => Promise<string>): Promise<GuestResult> {
  try {
    updateTag(commentsTag(await work()));
  } catch (error) {
    if (error instanceof GuestError) return { ok: false, message: error.message };
    console.error(error);
    return { ok: false, message: "잘 안됐어요. 다시 눌러 주세요." };
  }
  return { ok: true };
}

export async function addCommentAction(slug: string, input: GuestInput): Promise<GuestResult> {
  return run(() => addComment(slug, input));
}

export async function editCommentAction(id: number, input: GuestInput): Promise<GuestResult> {
  return run(() => editComment(id, input));
}

export async function deleteCommentAction(id: number): Promise<GuestResult> {
  return run(() => deleteComment(id));
}
