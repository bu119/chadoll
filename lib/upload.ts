import { randomBytes } from "node:crypto";
import { put } from "@vercel/blob";
import sharp from "sharp";
import { diaryCategories } from "@/content/diary";
import { getSeoulDate } from "@/lib/date";
import { getDb } from "@/lib/db";
import { chadol } from "@/lib/site";
import { MAX_PHOTOS, uploadTopics } from "@/lib/upload-options";

// 휴대폰에서 올린 사진과 일기를 저장한다. 부르는 쪽(app/diaries/new/actions.ts)이 로그인을 확인한다.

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

export type NewDiary = {
  title: string;
  category: string;
  body: string;
  topic: string;
  /** "YYYY-MM-DD" */
  taken: string;
  photoIds: string[];
};

function sceneOf(topic: string, month: number): string {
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
    return await store(`share/${slug}.jpg`, data);
  } catch {
    return null;
  }
}

/** 올려 둔 사진으로 일기 한 편을 만든다. 새 일기의 주소 이름을 돌려준다. */
export async function createDiary(input: NewDiary): Promise<string> {
  const sql = getDb();
  if (!sql) throw new UploadError("저장소가 연결되지 않았어요.");

  const title = input.title.trim();
  const body = input.body.split("\n").map((line) => line.trim()).filter(Boolean);
  const { year, month, day } = getSeoulDate(new Date());
  const today = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const birth = `${chadol.birth.year}-${String(chadol.birth.month).padStart(2, "0")}-01`;
  const taken = input.taken;
  const ids = [...new Set(input.photoIds)];

  if (!title || title.length > 40) throw new UploadError("제목은 1~40자로 적어 주세요.");
  if (body.length === 0 || input.body.length > 2000) throw new UploadError("일기는 2,000자까지 적어 주세요.");
  if (!diaryCategories.some((name) => name === input.category)) throw new UploadError("분류를 골라 주세요.");
  if (!uploadTopics.some((item) => item.id === input.topic)) throw new UploadError("사진첩 주제를 골라 주세요.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(taken) || Number.isNaN(Date.parse(taken)) || taken < birth || taken > today) {
    throw new UploadError("찍은 날을 다시 확인해 주세요.");
  }
  if (ids.length === 0 || ids.length > MAX_PHOTOS) throw new UploadError(`사진은 1~${MAX_PHOTOS}장이에요.`);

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
      select ${slug}, ${title}, ${input.category}, ${body}, ${share}
      where (select count(*) from free) = ${ids.length}
      returning slug
    )
    update photos p
    set diary_slug = diary.slug, diary_order = x.n, taken = ${taken}, scene = ${sceneOf(input.topic, Number(taken.slice(5, 7)))},
      alt = ${`${title}, 차돌이 사진`}
    from diary, unnest(${ids}::text[]) with ordinality as x(id, n)
    where p.id = x.id
    returning p.id`;
  if (saved.length !== ids.length) throw new UploadError("사진을 다시 골라 주세요.");
  return slug;
}
