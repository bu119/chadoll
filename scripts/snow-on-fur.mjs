// 겨울 표지에서 차돌이 귀 끝과 정수리에 쌓이는 눈(components/home/WinterSnow.tsx)을 만든다.
// 표지 사진(main.jpg)의 털 결을 읽어, 윗면은 소복하고 아래로 갈수록 털 사이로 스며드는 투명한 그림으로 저장한다.
// 자리는 사진 좌표(1200×1600)로 적는다. 표지 사진을 바꾸면 line 을 새 털 윗선에 맞추고 다시 만든다.
// 실행: node scripts/snow-on-fur.mjs
import path from "node:path";
import sharp from "sharp";

const PHOTO = path.join("public", "images", "home", "main.jpg");
const OUT_DIR = path.join("public", "images", "snow");
/** 고해상도 화면에서도 또렷하게 사진의 두 배로 그린다 */
const SCALE = 2;

/**
 * box: 그림이 놓이는 칸(left, top, width, height)
 * line: 털 윗선. 눈은 이 선의 처음부터 끝까지 덮이고 양 끝으로 갈수록 얇아진다
 * thick: 윗선 위로 쌓인 두께, depth: 털 속으로 스며드는 깊이
 */
const PILES = [
  {
    name: "left-ear",
    box: [250, 80, 190, 120],
    line: [[266, 145], [282, 132], [300, 124], [340, 120], [378, 123], [398, 134], [412, 150]],
    thick: 13,
    depth: 30,
  },
  {
    name: "right-ear",
    box: [840, 80, 190, 120],
    line: [[856, 144], [872, 133], [897, 127], [927, 125], [968, 130], [990, 144], [1004, 158]],
    thick: 13,
    depth: 30,
  },
  {
    name: "crown",
    box: [510, 160, 250, 140],
    line: [[528, 233], [560, 227], [600, 222], [640, 220], [680, 221], [710, 219], [738, 213]],
    thick: 22,
    depth: 44,
  },
];

const clamp = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = (a, b, t) => a + (b - a) * t;

/** 늘 같은 값이 나오는 난수와, 그 사이를 부드럽게 이은 무늬 */
const hash = (x, y) => {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const noise = (x, y) => {
  const [ix, iy] = [Math.floor(x), Math.floor(y)];
  const [fx, fy] = [smooth(0, 1, x - ix), smooth(0, 1, y - iy)];
  return mix(
    mix(hash(ix, iy), hash(ix + 1, iy), fx),
    mix(hash(ix, iy + 1), hash(ix + 1, iy + 1), fx),
    fy,
  );
};

const lineAt = (line, x) => {
  const i = Math.min(line.length - 2, Math.max(0, line.findIndex(([px]) => px > x) - 1));
  const [[x0, y0], [x1, y1]] = [line[i], line[i + 1]];
  return mix(y0, y1, smooth(0, 1, (x - x0) / (x1 - x0)) * 0.5 + clamp((x - x0) / (x1 - x0)) * 0.5);
};

const { mkdir } = await import("node:fs/promises");
await mkdir(OUT_DIR, { recursive: true });

for (const { name, box, line, thick, depth } of PILES) {
  const [left, top, width, height] = box;
  const [W, H] = [width * SCALE, height * SCALE];
  const crop = await sharp(PHOTO).extract({ left, top, width, height }).toBuffer();
  const grey = (blur) => {
    const image = sharp(crop).resize(W, H, { kernel: "cubic" }).greyscale();
    return (blur ? image.blur(blur) : image).raw().toBuffer();
  };
  // 털 한 올 한 올의 밝고 어두운 결: 밝은 올 위에는 눈이 얹히고, 어두운 틈은 비워 둔다
  const [sharpGrey, softGrey] = await Promise.all([grey(1), grey(9)]);

  const [x0, x1] = [line[0][0], line[line.length - 1][0]];
  const out = Buffer.alloc(W * H * 4);
  // 투명한 곳도 흰색으로 채워, 흐릴 때 검은 테가 생기지 않게 한다
  for (let i = 0; i < out.length; i++) out[i] = i % 4 === 3 ? 0 : 240;
  for (let py = 0; py < H; py++) {
    for (let px = 0; px < W; px++) {
      const [x, y] = [left + px / SCALE, top + py / SCALE];
      const u = (x - x0) / (x1 - x0);
      if (u <= 0 || u >= 1) continue;
      // 가운데가 두툼하고 양 끝이 얇은 모양에 굴곡을 섞는다
      const body = Math.pow(Math.sin(Math.PI * u), 0.6);
      const lump = noise(x / 17, 3) * 0.55 + noise(x / 7, 9) * 0.3 + noise(x / 2.6, 21) * 0.15;
      const h = thick * body * (0.55 + 0.75 * lump);
      const d = depth * body * (0.45 + 0.9 * noise(x / 9, 40) * 0.6 + 0.5 * noise(x / 3, 50));
      const base = lineAt(line, x) + 3;
      const i = py * W + px;
      const strand = (sharpGrey[i] - softGrey[i]) / 22;
      const grain = noise(x * 1.1, y * 1.1) - 0.5;

      let alpha;
      if (y < base) {
        // 윗면: 알갱이가 보일 만큼만 흐트러진 소복한 테두리
        const edge = base - h + grain * 3.4;
        alpha = smooth(edge - 0.9, edge + 1.3, y);
      } else {
        // 아랫면: 깊어질수록 털 올 사이로 드문드문 남는다
        const t = (y - base) / Math.max(d, 1);
        const packed = smooth(0.2, 0.8, 1.1 - t + strand * 0.75 * smooth(0, 0.3, t) + grain * 0.45);
        // 그 아래로는 털끝에 흩뿌려진 눈가루가 성기게 이어진다
        const speck = smooth(0.7, 0.86, noise(x / 1.5 + 30, y / 1.9 + 30) + strand * 0.1);
        const dust = speck * (1 - smooth(0.7, 2.3, t)) * 0.85;
        alpha = Math.max(packed * (1 - smooth(0.7, 1.5, t) * 0.7), dust);
      }
      alpha *= smooth(0, 0.14, Math.min(u, 1 - u) + grain * 0.12);
      if (alpha <= 0.01) continue;

      // 위는 희고 아래와 움푹한 곳은 푸른 그늘이 진다
      const level = clamp((y - (base - h)) / (h + d * 0.7));
      const dent = noise(x / 6, y / 4 + 70) * 0.6 + noise(x / 2.2, y / 2 + 90) * 0.4;
      const shade = clamp(level * 0.5 + (dent - 0.5) * 0.4);
      out[i * 4] = mix(255, 212, shade);
      out[i * 4 + 1] = mix(255, 221, shade);
      out[i * 4 + 2] = mix(255, 233, shade);
      out[i * 4 + 3] = Math.round(alpha * 250);
    }
  }
  const file = path.join(OUT_DIR, `${name}.webp`);
  // 사진의 초점만큼 살짝 풀어 준다
  const info = await sharp(out, { raw: { width: W, height: H, channels: 4 } })
    .blur(0.8)
    .webp({ quality: 88, alphaQuality: 70, smartSubsample: true, effort: 6 })
    .toFile(file);
  console.log(`${file} ${Math.round(info.size / 1024)}KB`);
}
