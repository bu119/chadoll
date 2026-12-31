"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { logIn, LoginError, requireAdmin } from "@/lib/auth";
import { createDiary, deleteDiary, savePhoto, updateDiary, UploadError, type NewDiary } from "@/lib/upload";
import type { UnusedPhotos } from "@/lib/upload-options";

export type LoginState = { message?: string };

export async function loginAction(_state: LoginState, form: FormData): Promise<LoginState> {
  const result = await logIn(String(form.get("password") ?? ""));
  if (result === "wait") return { message: "여러 번 틀렸어요. 15분 뒤에 다시 해 주세요." };
  if (result === "wrong") return { message: "비밀번호가 달라요." };
  // 수정 화면에서 로그인했으면 그 일기로 돌아간다.
  const slug = String(form.get("slug") ?? "");
  redirect(/^[a-z0-9-]+$/.test(slug) ? `/diaries/${slug}/edit` : "/diaries/new");
}

type Result<T> = ({ ok: true } & T) | { ok: false; message: string };

const LOGIN_ENDED = "로그인이 끝났어요. 쓴 글을 복사해 두고, 화면을 새로 고쳐 다시 로그인해 주세요.";

const fail = (error: unknown, message: string, loginMessage = LOGIN_ENDED) => {
  if (error instanceof LoginError) return { ok: false as const, message: loginMessage };
  if (error instanceof UploadError) return { ok: false as const, message: error.message };
  console.error(error);
  return { ok: false as const, message };
};

/** 일기는 홈·일기·사진첩·소개에 모두 나온다. 바뀌면 미리 만든 화면도 함께 새로 만든다. */
function refresh() {
  updateTag("diaries");
  updateTag("photos");
  revalidatePath("/", "layout");
}

export async function uploadPhotoAction(form: FormData): Promise<Result<{ id: string }>> {
  try {
    await requireAdmin();
    const file = form.get("photo");
    if (!(file instanceof File)) return { ok: false, message: "사진을 골라 주세요." };
    return { ok: true, id: await savePhoto(file) };
  } catch (error) {
    return fail(error, "사진을 올리지 못했어요. 다시 눌러 주세요.");
  }
}

export async function publishDiaryAction(input: NewDiary): Promise<Result<{ slug: string }>> {
  try {
    await requireAdmin();
    const slug = await createDiary(input);
    refresh();
    return { ok: true, slug };
  } catch (error) {
    return fail(error, "등록하지 못했어요. 다시 눌러 주세요.");
  }
}

/** 저장하면 그 일기로 옮긴다. 돌아오는 값이 있으면 실패다. */
export async function updateDiaryAction(slug: string, input: NewDiary, unused: UnusedPhotos): Promise<{ ok: false; message: string }> {
  try {
    await requireAdmin();
    await updateDiary(slug, input, unused);
    refresh();
  } catch (error) {
    return fail(error, "저장하지 못했어요. 다시 눌러 주세요.");
  }
  redirect(`/diaries/${slug}`);
}

/** 삭제하면 일기 목록으로 옮긴다. 돌아오는 값이 있으면 실패다. */
export async function deleteDiaryAction(slug: string, photos: UnusedPhotos): Promise<{ ok: false; message: string }> {
  try {
    await requireAdmin();
    await deleteDiary(slug, photos);
    refresh();
  } catch (error) {
    // 버튼은 로그인이 끝난 뒤에도 남아 있을 수 있다.
    return fail(error, "삭제하지 못했어요. 다시 눌러 주세요.", "로그인이 끝났어요. 수정을 눌러 다시 로그인해 주세요.");
  }
  redirect("/diaries");
}
