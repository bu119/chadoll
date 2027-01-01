"use server";

import { updateTag } from "next/cache";
import type { GuestResult } from "@/app/guestbook/actions";
import { addComment, commentsTag, deleteComment, editComment } from "@/lib/comments";
import { GuestError, type GuestInput } from "@/lib/guest";

async function run(slug: string, work: () => Promise<void>): Promise<GuestResult> {
  try {
    await work();
  } catch (error) {
    if (error instanceof GuestError) return { ok: false, message: error.message };
    console.error(error);
    return { ok: false, message: "잘 안됐어요. 다시 눌러 주세요." };
  }
  updateTag(commentsTag(slug));
  return { ok: true };
}

export async function addCommentAction(slug: string, input: GuestInput): Promise<GuestResult> {
  return run(slug, () => addComment(slug, input));
}

export async function editCommentAction(slug: string, id: number, input: GuestInput): Promise<GuestResult> {
  return run(slug, () => editComment(id, input));
}

export async function deleteCommentAction(slug: string, id: number): Promise<GuestResult> {
  return run(slug, () => deleteComment(id));
}
