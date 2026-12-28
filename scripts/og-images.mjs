// 사진첩 주제·나이 묶음과 일기마다 카카오톡 등 공유 미리보기 사진(1200×630)을 만든다.
// photos/ 원본에서 잘라 public/images/og/<id>.jpg 로 저장한다. 원본이 없는 곳에서는 줄여 둔
// public/images/home/ 사진(1200×1600)에서 자른다.
// 어떤 사진을 어디서 자를지는 content/og-images.json 에서 정한다.
// left·top·width: 바로 세운 원본 대비 비율. 높이는 1200:630 비율에 맞춰 계산하고, 원본 밖으로 나가면 안쪽으로 당긴다.
// 카카오는 이 사진을 2:1로 잘라(위아래 15px쯤) 800×400으로 줄이므로, 귀 끝~턱이 위아래 끝에 붙지 않게 정한다.
// 실행: node scripts/og-images.mjs [id ...]
import { access, mkdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { PHOTOS, SRC_DIR, source } from "./photo-sources.mjs";

const OUT_DIR = path.join("public", "images", "og");
const WIDTH = 1200;
const HEIGHT = 630;
const MAX_KB = 200;

const HOME_DIR = path.join("public", "images", "home");
const hasOriginals = await access(SRC_DIR).then(
  () => true,
  () => false,
);
if (!hasOriginals) console.log(`원본이 없어서 ${HOME_DIR}/ 의 줄인 사진에서 잘라요.`);

// 실행할 때 id 를 적으면 그것만 만든다: node scripts/og-images.mjs sea rest
const only = process.argv.slice(2);
const entries = JSON.parse(await readFile(path.join("content", "og-images.json"), "utf8"));

await mkdir(OUT_DIR, { recursive: true });
for (const [id, { file, left, top, width }] of Object.entries(entries)) {
  if (only.length > 0 && !only.includes(id)) continue;
  const photo = PHOTOS[file];
  if (photo === undefined) throw new Error(`photo-sources.mjs 에 없는 사진: ${file}`);
  const { n, ext, turn } = typeof photo === "number" ? { n: photo } : photo;
  const input = hasOriginals ? source(n, ext) : path.join(HOME_DIR, `${file}.jpg`);
  const rotate = hasOriginals ? turn : undefined;
  const meta = await sharp(input).metadata();
  // 옆으로 누운 원본(EXIF)이나 90·270도 돌린 원본은 가로·세로가 바뀐다
  const turned = rotate ? rotate % 180 !== 0 : (meta.orientation ?? 1) >= 5;
  const W = turned ? meta.height : meta.width;
  const H = turned ? meta.width : meta.height;

  let w = Math.round(W * width);
  let h = Math.round((w * HEIGHT) / WIDTH);
  if (h > H) {
    h = H;
    w = Math.round((h * WIDTH) / HEIGHT);
  }
  const x = Math.min(W - w, Math.max(0, Math.round(W * left)));
  const y = Math.min(H - h, Math.max(0, Math.round(H * top)));

  const out = path.join(OUT_DIR, `${id}.jpg`);
  // 풀밭처럼 자잘한 사진은 커지기 쉬워서, 200KB 안에 들 때까지 품질을 5씩 낮춘다(60까지).
  let quality = 85;
  let kb = Infinity;
  while (quality > 60 && kb > MAX_KB) {
    quality -= 5;
    await sharp(input)
      .rotate(rotate) // 각도가 없으면 EXIF 방향 보정
      .extract({ left: x, top: y, width: w, height: h })
      .resize(WIDTH, HEIGHT)
      .jpeg({ quality, mozjpeg: true })
      .toFile(out);
    kb = (await stat(out)).size / 1024;
  }
  const notes = [w < WIDTH ? `원본 ${w}px을 키움` : "", kb > MAX_KB ? `${MAX_KB}KB 넘음` : ""].filter(Boolean);
  console.log(`${id}.jpg  ← 김차돌 (${n}) ${w}×${h}  품질 ${quality}  ${kb.toFixed(0)}KB${notes.length ? `  ⚠ ${notes.join(", ")}` : ""}`);
}
