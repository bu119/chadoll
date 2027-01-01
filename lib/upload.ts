import { randomBytes } from "node:crypto";
import { del, put } from "@vercel/blob";
import sharp from "sharp";
import { diaryCategories } from "@/content/diary";
import { getSeoulDate } from "@/lib/date";
import { getDb } from "@/lib/db";
import { isFilePhoto } from "@/lib/gallery";
import { chadol } from "@/lib/site";
import { MAX_PHOTOS, uploadTopics, type UnusedPhotos } from "@/lib/upload-options";

// 휴대폰에서 올린 사진과 일기를 저장한다. 부르는 쪽(app/diaries/actions.ts)이 로그인을 확인한다.

const MAX_BYTES = 2_500_000;

/** 사람이 읽을 수 있는, 화면에 그대로 보여 줄 실패 이유 */
export class UploadError extends Error {}

const newName = () => randomBytes(8).toString("hex");

async function store(path: string, body: Buffer): Promise<string> {
  const { url } = await put(path, body, { access: "public", contentType: "image/jpeg" });
  return url;
}

/** 사진 한 장을 다시 만들어(위치 같은 정보는 사라진다) 저장한다. 일기를 올리기 전까지는 화면에 나오지 않는다. */
export async function savePhoto(file: File): Promise<string> {
  const sql = getDb();
  if (!sql) throw new UploadError("저장소가 연결되지 않았어요.");
  if (file.size > MAX_BYTES) throw new UploadError("사진이 너무 커요.");

  let output: { data: Buffer; info: { width: number; height: number } };
  try {
    const image = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 30_000_000 });
    const { format } = await image.metadata();
    if (!format || !["jpeg", "png", "webp"].includes(format)) throw new Error(format);
    output = await image
      .rotate()
      .resize(1600, 1600, { fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true })
      .toBuffer({ resolveWithObject: true });
  } catch {
    throw new UploadError("읽을 수 없는 사진이에요.");
  }

  const id = `photo-${newName()}`;
  const src = await store(`diary/${id}.jpg`, output.data);
  await sql`
    insert into photos (id, src, alt, width, height)
    values (${id}, ${src}, ${"차돌이 사진"}, ${output.info.width}, ${output.info.height})`;
  return id;
}

type DiaryText = { title: string; category: string; body: string };

export type NewDiary = DiaryText & {
  topic: string;
  /** "YYYY-MM-DD" */
  taken: string;
  photoIds: string[];
};

export function sceneOf(topic: string, month: number): string {
  if (topic !== "walks") return topic;
  if (month >= 3 && month <= 5) return "spring";
  if (month >= 6 && month <= 8) return "summer";
  if (month >= 9 && month <= 11) return "autumn";
  return "winter";
}

/** 공유 미리보기 사진(1200×630). 만들지 못하면 사이트 기본 사진을 쓰면 되므로 null. */
async function makeShareImage(src: string, slug: string): Promise<string | null> {
  try {
    const response = await fetch(src);
    if (!response.ok) return null;
    const data = await sharp(Buffer.from(await response.arrayBuffer()))
      .resize(1200, 630, { fit: "cover", position: sharp.strategy.attention })
      .jpeg({ quality: 75, mozjpeg: true })
      .toBuffer();
    // 대표 사진을 바꾸면 새 이름으로 만들어, 예전 공유 사진이 남아 보이지 않게 한다.
    return await store(`share/${slug}-${newName().slice(0, 6)}.jpg`, data);
  } catch {
    return null;
  }
}

function checkText({ title: rawTitle, category, body: rawBody }: DiaryText) {
  const title = rawTitle.trim();
  const body = rawBody.split("\n").map((line) => line.trim()).filter(Boolean);
  if (!title || title.length > 40) throw new UploadError("제목은 1~40자로 적어 주세요.");
  if (body.length === 0 || rawBody.length > 2000) throw new UploadError("일기는 2,000자까지 적어 주세요.");
  if (!diaryCategories.some((name) => name === category)) throw new UploadError("분류를 골라 주세요.");
  return { title, category, body };
}

/** 태어난 달부터 오늘까지의 "YYYY-MM-DD" 만 받는다. */
export function checkTaken(taken: string): void {
  const { year, month, day } = getSeoulDate(new Date());
  const today = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const birth = `${chadol.birth.year}-${String(chadol.birth.month).padStart(2, "0")}-01`;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(taken) || Number.isNaN(Date.parse(taken)) || taken < birth || taken > today) {
    throw new UploadError("찍은 날을 다시 확인해 주세요.");
  }
}

function checkPhotos({ topic, taken, photoIds }: NewDiary) {
  const ids = [...new Set(photoIds)];
  if (!uploadTopics.some((item) => item.id === topic)) throw new UploadError("사진첩 주제를 골라 주세요.");
  checkTaken(taken);
  if (ids.length === 0 || ids.length > MAX_PHOTOS) throw new UploadError(`사진은 1~${MAX_PHOTOS}장이에요.`);
  return { ids, taken, scene: sceneOf(topic, Number(taken.slice(5, 7))) };
}

/** 올려 둔 사진으로 일기 한 편을 만든다. 새 일기의 주소 이름을 돌려준다. */
export async function createDiary(input: NewDiary): Promise<string> {
  const sql = getDb();
  if (!sql) throw new UploadError("저장소가 연결되지 않았어요.");

  const { title, category, body } = checkText(input);
  const { ids, taken, scene } = checkPhotos(input);

  const found = await sql`select id, src from photos where id = any(${ids}) and diary_slug is null`;
  if (found.length !== ids.length) throw new UploadError("사진을 다시 골라 주세요.");

  const slug = `${taken}-${newName().slice(0, 6)}`;
  const cover = found.find((row) => row.id === ids[0]);
  const share = cover ? await makeShareImage(cover.src, slug) : null;

  // 한 문장으로 넣어서 일기와 사진 연결이 함께 되거나 함께 안 된다.
  const saved = await sql`
    with free as (select id from photos where id = any(${ids}) and diary_slug is null for update),
    diary as (
      insert into diaries (slug, title, category, body, share_src)
      select ${slug}, ${title}, ${category}, ${body}, ${share}
      where (select count(*) from free) = ${ids.length}
      returning slug
    )
    update photos p
    set diary_slug = diary.slug, diary_order = x.n, taken = ${taken}, scene = ${scene},
      alt = ${`${title}, 차돌이 사진`}
    from diary, unnest(${ids}::text[]) with ordinality as x(id, n)
    where p.id = x.id
    returning p.id`;
  if (saved.length !== ids.length) throw new UploadError("사진을 다시 골라 주세요.");
  return slug;
}

export type DiaryDraft = Omit<NewDiary, "photoIds"> & {
  slug: string;
  /** 마지막으로 저장한 때 */
  updatedAt: string;
  photos: { id: string; src: string }[];
  /** 처음부터 있던 일기는 글만 고친다. 사진과 날짜는 배포할 때마다 파일에 맞춰진다. */
  textOnly: boolean;
};

/** 수정 화면에 채워 넣을 일기. 캐시를 거치지 않고 지금 저장된 글을 읽는다. */
export async function getDiaryDraft(slug: string): Promise<DiaryDraft | null> {
  const sql = getDb();
  if (!sql) return null;
  const [diaries, photos] = await sql.transaction([
    sql`select title, category, body, updated_at::text from diaries where slug = ${slug}`,
    sql`select id, src, taken, scene from photos where diary_slug = ${slug} order by diary_order`,
  ]);
  const [diary] = diaries;
  const [cover] = photos;
  if (!diary || !cover) return null;
  return {
    slug,
    updatedAt: diary.updated_at,
    title: diary.title,
    category: diary.category,
    body: diary.body.join("\n\n"),
    // 산책은 계절 장면(봄·여름 …)으로 나뉘어 있어 주제 이름으로 되돌린다.
    topic: uploadTopics.some((item) => item.id === cover.scene) ? cover.scene : "walks",
    taken: cover.taken ?? "",
    photos: photos.map(({ id, src }) => ({ id, src })),
    textOnly: photos.some(({ src }) => isFilePhoto({ src })),
  };
}

/** 저장소에서 뺀 사진 파일을 지운다. 화면에는 이미 나오지 않으므로 실패해도 넘어간다. */
export async function removeFiles(urls: (string | null | undefined)[]): Promise<void> {
  // 사진 파일은 미리보기와 개발에서도 운영과 같은 것을 쓴다. 거기서 지우면 실제 사진이 사라지므로 운영에서만 지운다.
  if (process.env.VERCEL_ENV !== "production") return;
  const files = urls.filter((url) => typeof url === "string");
  if (files.length === 0) return;
  try {
    await del(files);
  } catch (error) {
    console.error(error);
  }
}

/** 일기 한 편을 고친다. 주소는 그대로다. 뺀 사진은 사진첩에 두거나(keep) 지운다(delete). */
export async function updateDiary(slug: string, input: NewDiary, unused: UnusedPhotos): Promise<void> {
  const sql = getDb();
  if (!sql) throw new UploadError("저장소가 연결되지 않았어요.");

  const { title, category, body } = checkText(input);
  const now = await sql`
    select d.share_src, p.id, p.src from diaries d join photos p on p.diary_slug = d.slug
    where d.slug = ${slug} order by p.diary_order`;
  if (now.length === 0) throw new UploadError("이미 삭제한 일기예요.");

  if (now.some(({ src }) => isFilePhoto({ src }))) {
    await sql`update diaries set title = ${title}, category = ${category}, body = ${body}, updated_at = now() where slug = ${slug}`;
    return;
  }

  const { ids, taken, scene } = checkPhotos(input);
  const found = await sql`select id, src from photos where id = any(${ids}) and (diary_slug is null or diary_slug = ${slug})`;
  if (found.length !== ids.length) throw new UploadError("사진을 다시 골라 주세요.");

  const oldShare: string | null = now[0].share_src;
  const cover = found.find((row) => row.id === ids[0]);
  const newCover = cover && cover.id !== now[0].id;
  const share = newCover ? await makeShareImage(cover.src, slug) : oldShare;

  // 첫 줄이 이 일기를 잠가 한 번에 하나씩 고친다. 마지막 줄은 사진이 모자라면(다른 곳에서 먼저 지웠으면) 0 으로 나누어 모두 되돌린다.
  const results = await sql.transaction([
    sql`
      update diaries set title = ${title}, category = ${category}, body = ${body}, share_src = ${share}, updated_at = now()
      where slug = ${slug}`,
    unused === "delete"
      ? sql`delete from photos where diary_slug = ${slug} and not (id = any(${ids})) returning src`
      : sql`update photos set diary_slug = null, diary_order = null where diary_slug = ${slug} and not (id = any(${ids})) returning null as src`,
    sql`
      update photos p set diary_slug = ${slug}, diary_order = x.n, taken = ${taken}, scene = ${scene}, alt = ${`${title}, 차돌이 사진`}
      from unnest(${ids}::text[]) with ordinality as x(id, n)
      where p.id = x.id and (p.diary_slug is null or p.diary_slug = ${slug})`,
    sql`select 1 / (case when count(*) = ${ids.length} then 1 else 0 end) from photos where diary_slug = ${slug}`,
  ]);
  await removeFiles([...results[1].map((row) => row.src), newCover ? oldShare : null]);
}

/** 일기 한 편을 지운다. 사진은 사진첩에 두거나(keep) 함께 지운다(delete). 처음부터 있던 사진은 늘 남는다. */
export async function deleteDiary(slug: string, photos: UnusedPhotos): Promise<void> {
  const sql = getDb();
  if (!sql) throw new UploadError("저장소가 연결되지 않았어요.");

  const [removed, diaries] = await sql.transaction([
    sql`
      delete from photos
      where ${photos === "delete"} and diary_slug = ${slug} and src not like '/images/%'
      returning src`,
    // 남은 사진은 표의 연결(on delete set null)이 저절로 풀려 사진첩에만 남는다.
    sql`delete from diaries where slug = ${slug} returning share_src`,
  ]);
  await removeFiles([...removed.map((row) => row.src), diaries[0]?.share_src]);
}
