import { getDb } from "@/lib/db";
import { checkTaken, removeFiles, UploadError } from "@/lib/upload";
import { MAX_PHOTOS, sceneOf, topicOfScene, topicProblem, uploadTopics } from "@/lib/upload-options";

// 일기 없이 사진첩에만 두는 사진. 부르는 쪽(app/photos/actions.ts)이 로그인을 확인한다.
// 처음부터 있던 사진(/images/…)과 일기에 쓴 사진은 여기서 바꾸지 않는다.

export type PhotoPlace = {
  topic: string;
  /** "YYYY-MM-DD" */
  taken: string;
};

export type NewPhoto = { id: string; taken: string };

/** 주제와 찍은 날이 올바르고 서로 맞는지 본다. */
function checkPlace(topic: string, dates: string[]): void {
  if (!uploadTopics.some((item) => item.id === topic)) throw new UploadError("사진첩 주제를 골라 주세요.");
  dates.forEach(checkTaken);
  const problem = topicProblem(topic, dates);
  if (problem) throw new UploadError(problem);
}

const altOf = (topic: string) =>
  topic === "baby" ? "아기 때 차돌이" : `${uploadTopics.find((item) => item.id === topic)?.title} 사진 속 차돌이`;

/** 올려만 둔 사진에 주제와 찍은 날을 정해 사진첩에 넣는다. */
export async function addPhotos(photos: NewPhoto[], topic: string): Promise<void> {
  const sql = getDb();
  if (!sql) throw new UploadError("저장소가 연결되지 않았어요.");
  if (photos.length === 0 || photos.length > MAX_PHOTOS) throw new UploadError(`사진은 1~${MAX_PHOTOS}장이에요.`);
  checkPlace(topic, photos.map(({ taken }) => taken));

  await sql.transaction(
    photos.map(
      ({ id, taken }) => sql`
        update photos set scene = ${sceneOf(topic, taken)}, taken = ${taken}, alt = ${altOf(topic)}
        where id = ${id} and diary_slug is null and src not like '/images/%'`,
    ),
  );
}

export type EditablePhoto = PhotoPlace & { id: string; src: string };

/** 고칠 수 있는 사진(올린 것이고 일기에 쓰지 않은 것). 아니면 null. */
export async function getEditablePhoto(id: string): Promise<EditablePhoto | null> {
  const sql = getDb();
  if (!sql) return null;
  const [row] = await sql`
    select id, src, taken, scene from photos
    where id = ${id} and scene is not null and diary_slug is null and src not like '/images/%'`;
  if (!row) return null;
  return {
    id: row.id,
    src: row.src,
    taken: row.taken ?? "",
    topic: topicOfScene(row.scene),
  };
}

export async function updatePhoto(id: string, { topic, taken }: PhotoPlace): Promise<void> {
  const sql = getDb();
  if (!sql) throw new UploadError("저장소가 연결되지 않았어요.");
  checkPlace(topic, [taken]);
  const saved = await sql`
    update photos set scene = ${sceneOf(topic, taken)}, taken = ${taken}, alt = ${altOf(topic)}
    where id = ${id} and diary_slug is null and src not like '/images/%'
    returning id`;
  if (saved.length === 0) throw new UploadError("고칠 수 없는 사진이에요.");
}

export async function deletePhoto(id: string): Promise<void> {
  const sql = getDb();
  if (!sql) throw new UploadError("저장소가 연결되지 않았어요.");
  const removed = await sql`
    delete from photos where id = ${id} and diary_slug is null and src not like '/images/%'
    returning src`;
  if (removed.length === 0) throw new UploadError("삭제할 수 없는 사진이에요.");
  await removeFiles(removed.map((row) => row.src));
}
