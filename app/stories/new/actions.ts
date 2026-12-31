"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { logIn, requireAdmin } from "@/lib/auth";
import { createDiary, savePhoto, UploadError, type NewDiary } from "@/lib/upload";

export type LoginState = { message?: string };

export async function loginAction(_state: LoginState, form: FormData): Promise<LoginState> {
  const result = await logIn(String(form.get("password") ?? ""));
  if (result === "wait") return { message: "여러 번 틀렸어요. 15분 뒤에 다시 해 주세요." };
  if (result === "wrong") return { message: "비밀번호가 달라요." };
  redirect("/stories/new");
}

type Result<T> = ({ ok: true } & T) | { ok: false; message: string };

const fail = (error: unknown) => {
  if (!(error instanceof UploadError)) console.error(error);
  return { ok: false as const, message: error instanceof UploadError ? error.message : "올리지 못했어요. 다시 눌러 주세요." };
};

export async function uploadPhotoAction(form: FormData): Promise<Result<{ id: string }>> {
  await requireAdmin();
  const file = form.get("photo");
  if (!(file instanceof File)) return { ok: false, message: "사진을 골라 주세요." };
  try {
    return { ok: true, id: await savePhoto(file) };
  } catch (error) {
    return fail(error);
  }
}

export async function publishDiaryAction(input: NewDiary): Promise<Result<{ slug: string }>> {
  await requireAdmin();
  try {
    const slug = await createDiary(input);
    updateTag("diaries");
    updateTag("photos");
    // 새 일기는 홈·일기·사진첩·소개에 모두 나온다. 미리 만든 화면도 함께 새로 만든다.
    revalidatePath("/", "layout");
    return { ok: true, slug };
  } catch (error) {
    return fail(error);
  }
}
