"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { LoginError, requireAdmin } from "@/lib/auth";
import { addPhotos, deletePhoto, updatePhoto, type NewPhoto, type PhotoPlace } from "@/lib/photo-upload";
import { UploadError } from "@/lib/upload";
import { photoHref } from "@/lib/upload-options";

type Failure = { ok: false; message: string };

const fail = (error: unknown, message: string): Failure => {
  if (error instanceof LoginError) return { ok: false, message: "로그인이 끝났어요. 화면을 새로 고쳐 다시 로그인해 주세요." };
  if (error instanceof UploadError) return { ok: false, message: error.message };
  console.error(error);
  return { ok: false, message };
};

/** 사진은 홈·사진첩·소개에 나온다. 바뀌면 미리 만든 화면도 함께 새로 만든다. */
function refresh() {
  updateTag("photos");
  // 사진이 사라지면 좋아요도 함께 사라진다.
  updateTag("likes");
  revalidatePath("/", "layout");
}

/** 올려 둔 사진(app/diaries/actions.ts 의 uploadPhotoAction)을 사진첩에 넣는다. */
export async function addPhotosAction(photos: NewPhoto[], topic: string): Promise<{ ok: true } | Failure> {
  try {
    await requireAdmin();
    await addPhotos(photos, topic);
    refresh();
    return { ok: true };
  } catch (error) {
    return fail(error, "등록하지 못했어요. 다시 눌러 주세요.");
  }
}

/** 저장하면 그 주제의 사진으로 옮긴다. 돌아오는 값이 있으면 실패다. */
export async function updatePhotoAction(id: string, place: PhotoPlace): Promise<Failure> {
  try {
    await requireAdmin();
    await updatePhoto(id, place);
    refresh();
  } catch (error) {
    return fail(error, "저장하지 못했어요. 다시 눌러 주세요.");
  }
  redirect(photoHref(place.topic, id));
}

/** 삭제하면 사진첩으로 옮긴다. 돌아오는 값이 있으면 실패다. */
export async function deletePhotoAction(id: string): Promise<Failure> {
  try {
    await requireAdmin();
    await deletePhoto(id);
    refresh();
  } catch (error) {
    return fail(error, "삭제하지 못했어요. 다시 눌러 주세요.");
  }
  redirect("/photos");
}
