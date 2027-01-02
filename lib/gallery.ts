import { cacheLife, cacheTag } from "next/cache";
import ogImages from "@/content/og-images.json";
import { faces } from "@/content/faces";
import photoDates from "@/content/photo-dates.json";
import { photoScenes } from "@/content/photos";
import { getTakenDate, koreanAge } from "@/lib/date";
import { readStoredPhotos } from "@/lib/photo-store";
import { site, type TraitId } from "@/lib/site";

/** 사진 찍은 달. scripts/photo-dates.mjs 가 원본에서 읽어 만들고, 없는 것은 손으로 채운다. */
const takenDates: Record<string, string | null> = photoDates;

export type Photo = {
  /** 파일 이름 (예: gallery-44). 크게 보기 주소의 ?photo= 값으로 쓴다. */
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  /** 찍은 달 (예: "2019-05"). 모르면 없다. */
  taken?: string;
  /** 정사각형 칸처럼 더 자를 때 남길 쪽. 귀가 사진 맨 위에 닿은 사진은 "top" 으로 귀가 잘리지 않게 한다. */
  focus?: "top";
};

export type SceneId =
  | "puppy"
  | "age-one"
  | "age-two"
  | "spring"
  | "summer"
  | "autumn"
  | "winter"
  | "rain"
  | "sea"
  | "cafe"
  | "picnic"
  | "dressed"
  | "snack"
  | "rest"
  | "friends";

/** 장면 이름을 함께 담은 사진. 나이별 대표 사진에 메모가 없을 때 쓴다. */
export type ScenePhoto = Photo & { scene: string };

/** 사진첩의 한 장면. 사진은 찍은 달 오래된 순이다. */
export type GalleryScene = {
  id: SceneId;
  title: string;
  photos: Photo[];
};

/** 전체 보기에서 주제를 놓는 방식 (components/photos/TopicPreview.tsx) */
export type GroupLayout = "lead-left" | "lead-right" | "row";


/** 파일 이름은 scripts/resize-photos.mjs 의 표와 같아야 한다. */
function photo(
  file: string,
  alt: string,
  { focus, width = 1200, height = 1600 }: Partial<Pick<Photo, "focus" | "width" | "height">> = {},
): Photo {
  const taken = takenDates[file];
  return {
    id: file,
    src: `/images/home/${file}.jpg`,
    alt,
    width,
    height,
    ...(taken ? { taken } : {}),
    ...(focus ? { focus } : {}),
  };
}

/** 홈페이지에 처음부터 있던 사진. 파일(content/photos.ts)이 기준이라 화면에서 바꾸거나 지우지 않는다. */
export const isFilePhoto = ({ src }: { src: string }) => src.startsWith("/images/");

/** 가로 사진인지. 여럿이 나란히 나온 사진이 많아, 세로 칸에 맞춰 자르지 않고 넓게 보여준다. */
export const isWide = ({ width, height }: Pick<Photo, "width" | "height">) => width > height;

/** 목록의 작은 정사각형 칸에 넣을 사진. 가로 사진은 양옆이 잘리므로 세로 사진을 먼저 고른다. */
export const getThumb = (photos: Photo[]): Photo => photos.find((item) => !isWide(item)) ?? photos[0];

/** 표지 사진 */
export const heroPhoto: Photo = photo("main", "복슬복슬한 털을 뽐내며 정면을 보고 활짝 웃는 차돌이");

/** 프로필 옆에 두는 사진 */
export const profilePhoto: Photo = photo("gallery-50", "단풍 든 공원 잔디밭에서 정면을 보며 활짝 웃는 차돌이");

/** "차돌이는요" 소개 다섯 칸의 사진 */
export const traitPhotos: Record<TraitId, Photo> = {
  snack: photo("gallery-104", "'차돌' 이름표 하네스를 하고 뼈 간식을 꼭 문 차돌이"),
  eyes: photo("gallery-148", "솔잎 깔린 흙길에 엎드려 고개를 갸웃하며 올려다보는 차돌이"),
  adventure: photo("gallery-51", "낙엽 진 보도를 걷다가 뒤돌아보는 차돌이"),
  cafe: photo("gallery-147", "카페 의자 등받이에 턱을 괴고 꾸벅꾸벅 조는 차돌이"),
  cat: photo("gallery-56", "카페 의자 방석에 고양이처럼 엎드린 차돌이"),
  smart: photo("gallery-101", "식탁 의자에 앉아 고개를 갸우뚱하며 올려다보는 차돌이"),
};

/** 푸터의 인사 사진. 가로(3:2)로 따로 만든 사진이다. (scripts/resize-photos.mjs 의 FAREWELL) */
export const farewellPhoto: Photo = {
  id: "farewell",
  src: "/images/home/farewell.jpg",
  alt: "햇살 아래 포대기에 얼굴만 내밀고 꾸벅꾸벅 조는 차돌이",
  width: 1800,
  height: 1200,
};

/** 파일로 둔 처음 사진. 고정해서 쓰는 사진(대표·공유 사진)은 여기서 찾는다. */
const fileScenes: GalleryScene[] = photoScenes.map((scene) => ({
  id: scene.id as SceneId,
  title: scene.title,
  photos: scene.photos.map(({ id, alt, ...options }) => photo(id, alt, options)),
}));

/** 장면마다 사진을 담아 돌려준다. 저장소를 연결했으면 올린 사진까지 함께 나온다. "photos" 태그로 새로 읽는다. */
async function getScenes(): Promise<GalleryScene[]> {
  "use cache";
  cacheTag("photos");
  cacheLife("max");

  const stored = await readStoredPhotos();
  if (!stored) return fileScenes;
  return fileScenes.map(({ id, title }) => ({ id, title, photos: stored.filter((item) => item.scene === id) }));
}

/**
 * 사진첩 주제. "차돌이가 어디서 무엇을 하고 있나" 한 가지 기준으로 나눈다. 주제 버튼과 사진첩, 홈에 이 순서대로 놓는다.
 * 사진은 장면 하나에, 장면은 주제 하나에만 속한다. 장면이 하나뿐인 주제는 장면 이름을 주제 이름과 같게 한다.
 * id 는 주제별 페이지 주소(/photos/[id])로 쓴다. "age" 는 나이별 보기 주소(/photos/age)라서 id 로 쓰지 않는다.
 * seoLine · seoDescription: 주제 페이지의 검색 제목("포메라니안 김차돌, …"의 뒷부분)과 설명. 화면에는 보이지 않는다.
 * cover: 홈 사진첩 사진. preview: 전체 보기에 먼저 보이는 사진(그 주제에 있는 사진만, 어기면 빌드 에러).
 * layout: 전체 보기에서 놓는 방식. lead-* 는 다섯 장(첫 사진을 왼쪽·오른쪽에 크게), row 는 넉 장을 나란히.
 */
const sceneGroups = [
  {
    id: "baby",
    seoLine: "아직은 솜뭉치",
    seoDescription: "솜뭉치 같던 아기 때부터 두 살까지. 벚꽃길과 바닷가를 걷던 갈색 포메라니안 차돌이 사진이에요.",
    title: "아기 차돌",
    scenes: ["puppy", "age-one", "age-two"],
    cover: "gallery-84",
    layout: "lead-left",
    preview: ["gallery-82", "gallery-84", "gallery-81", "gallery-127", "gallery-94"],
  },
  {
    id: "walks",
    seoLine: "뚱땅뚱땅 산책 중",
    seoDescription: "봄 공원, 가을 낙엽길, 비 오는 날 우비까지. 사계절 산책길에서 만난 차돌이 사진이에요.",
    title: "산책",
    scenes: ["spring", "summer", "autumn", "winter", "rain"],
    cover: "gallery-78",
    layout: "lead-right",
    preview: ["gallery-78", "gallery-62", "gallery-163", "gallery-97", "gallery-45"],
  },
  {
    id: "sea",
    seoLine: "바다 보러 온 날",
    seoDescription: "노란 구명조끼를 입고 헤엄치고, 모래사장에서 파도를 구경하는 차돌이 사진이에요.",
    title: "바다",
    scenes: ["sea"],
    cover: "gallery-108",
    layout: "row",
    preview: ["gallery-108", "gallery-68", "gallery-67", "gallery-100"],
  },
  {
    id: "cafe",
    seoLine: "카페에서 쉬는 중",
    seoDescription: "산책하다 힘들면 들르는 카페. 의자에 턱을 괴고 꾸벅꾸벅 조는 차돌이 사진이에요.",
    title: "카페",
    scenes: ["cafe"],
    cover: "gallery-75",
    layout: "lead-left",
    preview: ["gallery-75", "gallery-103", "gallery-22", "gallery-09", "gallery-184"],
  },
  {
    id: "picnic",
    seoLine: "신나는 소풍 날",
    seoDescription: "돗자리와 텐트에서 활짝 웃는 차돌이의 소풍 사진이에요.",
    title: "소풍",
    scenes: ["picnic"],
    cover: "gallery-21",
    layout: "row",
    preview: ["gallery-157", "gallery-21", "gallery-76", "gallery-117"],
  },
  {
    id: "dressed",
    seoLine: "오늘은 멋 좀 낸 날",
    seoDescription: "나비넥타이, 리본, 동그란 안경까지. 한껏 멋을 낸 신사 차돌이 사진이에요.",
    title: "멋 낸 날",
    scenes: ["dressed"],
    cover: "gallery-110",
    layout: "lead-right",
    preview: ["gallery-156", "gallery-110", "gallery-33", "gallery-162", "gallery-153"],
  },
  {
    id: "snack",
    seoLine: "간식 사냥 성공",
    seoDescription: "뼈 간식을 꼭 문 간식 사냥꾼 차돌이의 사진이에요.",
    title: "간식 사냥꾼",
    scenes: ["snack"],
    cover: "gallery-104",
    layout: "row",
    preview: ["gallery-104", "gallery-90", "gallery-15", "gallery-89"],
  },
  {
    id: "rest",
    seoLine: "지금은 쉬는 시간",
    seoDescription: "햇살 아래 졸고, 앞발을 베고 자고. 느긋하게 쉬는 차돌이 사진이에요.",
    title: "쉬는 시간",
    scenes: ["rest"],
    cover: "gallery-118",
    layout: "lead-left",
    preview: ["gallery-111", "gallery-118", "gallery-115", "gallery-146", "gallery-120"],
  },
  {
    id: "friends",
    seoLine: "친구들과 함께",
    seoDescription: "호두, 소담이, 토리, 소진이와 함께한 차돌이 사진이에요.",
    title: "친구들",
    scenes: ["friends"],
    cover: "gallery-34",
    layout: "row",
    preview: ["gallery-34", "gallery-60", "gallery-186", "gallery-185"],
  },
] as const satisfies readonly {
  id: string;
  seoLine: string;
  seoDescription: string;
  title: string;
  scenes: readonly SceneId[];
  cover: string;
  layout: GroupLayout;
  preview: readonly string[];
}[];

export type GroupId = (typeof sceneGroups)[number]["id"];

export type SceneGroup = {
  id: GroupId;
  title: string;
  seoLine: string;
  seoDescription: string;
  layout: GroupLayout;
  scenes: GalleryScene[];
  /** 주제의 사진 모두 (장면 순서대로) */
  photos: Photo[];
  /** 전체 보기에 먼저 보이는 사진 */
  preview: Photo[];
  /** 홈 사진첩 사진 */
  cover: Photo;
};

function findScene(scenes: GalleryScene[], id: SceneId): GalleryScene {
  const scene = scenes.find((item) => item.id === id);
  if (!scene) throw new Error(`없는 장면: ${id}`);
  return scene;
}

/** 그 주제에 있는 사진을 파일 이름으로 찾는다. 다른 주제 사진을 고르면 빌드 에러로 알린다. */
function pick(photos: Photo[], file: string, title: string): Photo {
  const found = photos.find((item) => item.id === file);
  if (!found) throw new Error(`"${title}" 주제에 없는 사진: ${file}`);
  return found;
}

export async function getSceneGroups(): Promise<SceneGroup[]> {
  const scenes = await getScenes();
  return sceneGroups.map(({ id, title, seoLine, seoDescription, layout, scenes: sceneIds, preview, cover }) => {
    const list = sceneIds.map((sceneId) => findScene(scenes, sceneId));
    const photos = list.flatMap((scene) => scene.photos);
    return {
      id,
      title,
      seoLine,
      seoDescription,
      layout,
      scenes: list,
      photos,
      preview: preview.map((file) => pick(photos, file, title)),
      cover: pick(photos, cover, title),
    };
  });
}

/** 사진첩 사진 수 */
export async function getPhotoCount(): Promise<number> {
  return (await getScenes()).reduce((sum, scene) => sum + scene.photos.length, 0);
}

/** 주제 하나. 없는 주제면 undefined. */
export async function getSceneGroup(id: string): Promise<SceneGroup | undefined> {
  return (await getSceneGroups()).find((group) => group.id === id);
}

/** 주제 순서에서 다음 주제. 마지막 주제 다음은 첫 주제로 돌아간다. */
export async function getNextGroup(group: GroupId): Promise<SceneGroup> {
  const groups = await getSceneGroups();
  const index = groups.findIndex((item) => item.id === group);
  return groups[(index + 1) % groups.length];
}

/** 파일 이름으로 사진 찾기. 사진첩에 없으면 빌드 에러로 알린다. */
export function getPhoto(file: string): Photo {
  const found = fileScenes.flatMap((scene) => scene.photos).find((item) => item.id === file);
  if (!found) throw new Error(`사진첩에 없는 사진: ${file}`);
  return found;
}

/** 사진을 칸에 맞춰 당겨 보여주는 정도와 그 기준점. 기준점은 사진 크기에 대한 비율이다. */
export type PhotoCrop = { scale: number; x: number; y: number };

/** 이맘때 사진에서 얼굴이 칸 폭에 차지하는 비율과 얼굴 가운데의 높이. 화질이 흐려지지 않게 당기는 정도에는 끝을 둔다. */
const FACE_WIDTH = 0.66;
const FACE_TOP = 0.45;
const MAX_CROP_SCALE = 2.2;

/** 얼굴이 정한 크기로, 칸 가운데에 오게 당긴다. 사진 밖이 보이지 않게 끝에서 멈춘다. */
function getFaceCrop([x, y, width]: [number, number, number]): PhotoCrop | undefined {
  const scale = Math.min(FACE_WIDTH / width, MAX_CROP_SCALE);
  if (scale <= 1) return undefined;
  const view = 1 / scale;
  const origin = (start: number) => Math.min(Math.max(start, 0), 1 - view) / (1 - view);
  return { scale, x: origin(x - view / 2), y: origin(y - view * FACE_TOP) };
}

export type MonthPhoto = Photo & { taken: string; crop?: PhotoCrop };

/**
 * 이맘때(그달과 앞뒤 달) 사진을 한 해에 한 장씩, 오래된 순. 그달에 가까운 사진을 먼저 고른다.
 * 처음부터 있던 사진은 얼굴 자리를 적어 둔 것(content/faces.ts)만 쓴다. 화면에서 올린 사진은 그런 사진이 없는 해에만 그대로 쓴다.
 */
export async function getPhotosAroundMonth(month: number): Promise<MonthPhoto[]> {
  /** 그달과 몇 달 떨어졌는지. 12월과 1월은 한 달 차이다. */
  const distance = (taken: string) => {
    const gap = Math.abs(Number(taken.slice(5, 7)) - month);
    return Math.min(gap, 12 - gap);
  };
  const order = Object.keys(faces);
  const rank = ({ id }: Photo) => (id in faces ? order.indexOf(id) : order.length);
  const photos = (await getScenes())
    .flatMap((scene) => scene.photos)
    .filter((item) => item.id in faces || (!isFilePhoto(item) && !isWide(item)))
    .flatMap<MonthPhoto>((item) => (item.taken && distance(item.taken) <= 1 ? [{ ...item, taken: item.taken }] : []))
    .sort((a, b) => Number(b.id in faces) - Number(a.id in faces) || distance(a.taken) - distance(b.taken) || rank(a) - rank(b));
  const years = [...new Set(photos.map((item) => item.taken.slice(0, 4)))].sort();
  return years
    .flatMap((year) => photos.find((item) => item.taken.startsWith(year)) ?? [])
    .map((item) => (item.id in faces ? { ...item, crop: getFaceCrop(faces[item.id]) } : item));
}

/** 장면들을 순서대로 한 줄로 편다. */
function toScenePhotos(list: GalleryScene[]): ScenePhoto[] {
  return list.flatMap((scene) => scene.photos.map((item) => ({ ...item, scene: scene.title })));
}

/**
 * 나이별 대표 사진. 나이마다 보여주고 싶은 차돌이 한 장을 고르고, 오래된 순서로 놓는다.
 * ABOUT "솜뭉치에서 신사로"가 이 목록을 그대로 보여주고, 사진첩 나이별 묶음은 첫 사진(가장 큰 자리)으로 쓴다.
 * 솜뭉치 시절(0살)은 회색에서 크림빛으로 털색이 바뀌는 과정을 보이려고 여러 장(생후 3·4·5·8·10·11개월)을 둔다. 앞의 것이 묶음의 대표다.
 * 한 살부터는 나이마다 한 장이다.
 * 찍은 날(content/photo-dates.json)이 있는 사진만 쓸 수 있고, 나이는 찍은 달로 계산한다.
 * 사진을 바꾸려면 file 만 바꾸면 된다. note 가 없으면 장면 이름을 보여준다.
 */
const ageCoverFiles: { file: string; note?: string }[] = [
  { file: "gallery-82", note: "우리 집에 온 해" }, // 2014-07 생후 3개월
  { file: "gallery-171", note: "간식 물고 빼꼼" }, // 2014-08 생후 4개월
  { file: "gallery-175", note: "회색 털이 연해지는 중" }, // 2014-09 생후 5개월
  { file: "gallery-81", note: "크림빛으로 물든 얼굴" }, // 2014-12 생후 8개월
  { file: "gallery-123", note: "얼룩말 담요 앞에서" }, // 2015-02 생후 10개월
  { file: "gallery-135", note: "처음 맞는 봄 산책" }, // 2015-03 생후 11개월
  { file: "gallery-125", note: "벚꽃잎 깔린 길에서" }, // 2015-04 1살 (첫 돌 무렵)
  { file: "gallery-94", note: "공원 산책" }, // 2016-08 2살
  { file: "gallery-144", note: "나비넥타이 신사" }, // 2017-06 3살
  { file: "gallery-180", note: "체크 리본 하고 무릎 위에서" }, // 2018-06 4살
  { file: "gallery-158", note: "민트 스카프 가을 산책" }, // 2019-11 5살
  { file: "gallery-151", note: "산책하다 무릎 위에서 쉬는 중" }, // 2021-02 6살
  { file: "gallery-44", note: "숲길 산책" }, // 2021-11 7살
  { file: "gallery-120", note: "활짝 웃는 얼굴" }, // 2023-02 8살
  { file: "gallery-95", note: "크리스마스트리 앞에서" }, // 2023-11 9살
  { file: "gallery-32", note: "초록 리본 단 날" }, // 2024-12 10살
  { file: "gallery-74", note: "카페 소파에서 활짝" }, // 2026-02 11살
  { file: "gallery-08", note: "오늘도 간식 사냥 중" }, // 2026-10 12살 (지금)
];

export type GrowthPhoto = ScenePhoto & { taken: string; note: string };

/** 사진 찍은 달로 계산한 그때 나이. 찍은 날이 없으면 null. */
function ageOf(item: Photo): number | null {
  return item.taken ? getTakenDate(item.taken).age : null;
}

/** ABOUT "솜뭉치에서 신사로": 나이별 대표 사진을 오래된 순서로. */
export async function getGrowthPhotos(): Promise<GrowthPhoto[]> {
  const all = toScenePhotos(await getScenes());
  const counts = new Map<number, number>();
  return ageCoverFiles.map(({ file, note }) => {
    const found = all.find((item) => item.id === file);
    if (!found) throw new Error(`사진첩에 없는 나이별 대표 사진: ${file}`);
    if (!found.taken) throw new Error(`찍은 날이 없는 나이별 대표 사진: ${file}`);
    const age = getTakenDate(found.taken).age;
    counts.set(age, (counts.get(age) ?? 0) + 1);
    if (age > 0 && (counts.get(age) ?? 0) > 1) throw new Error(`${age}살 대표 사진이 두 장: ${file}`);
    return { ...found, taken: found.taken, note: note ?? found.scene };
  });
}

/**
 * 사진첩 나이별 묶음에서 사진이 이보다 적은 나이는 옆 나이와 합친다.
 * 어린 나이부터 더해 가다 이만큼이 되면 한 묶음으로 끊고, 마지막에 남은 나이는 바로 앞 묶음에 붙인다.
 */
export const MIN_PHOTOS_PER_AGE = 5;

/** 사진첩 나이별 묶음. 장면처럼 제목·찍은 해·사진을 가진다. */
export type AgeGroup = {
  /** 바로가기(#age-3-5)에 쓰는 이름 */
  id: string;
  /** 묶음에 든 나이 (예: [3, 4, 5]). 주소(/photos/age/[나이])는 이 나이 모두 같은 묶음을 보여준다. */
  ages: number[];
  /** "솜뭉치 시절" · "한 살" · "세~다섯 살" */
  title: string;
  /** 첫 사진은 묶음의 대표 사진, 나머지는 찍은 달 오래된 순(같은 달은 사진첩 순서) */
  photos: Photo[];
};

/** 나이 묶음 이름. 우리말 숫자로 쓴다("한 살", "세~다섯 살"). */
function ageTitle(ages: number[]): string {
  const name = (age: number) => (age === 0 ? "솜뭉치 시절" : `${koreanAge(age)} 살`);
  if (ages.length === 1) return name(ages[0]);
  const last = `${koreanAge(ages.at(-1) ?? 0)} 살`;
  return ages[0] === 0 ? `솜뭉치 시절~${last}` : `${koreanAge(ages[0])}~${last}`;
}

/** 묶음의 대표 사진: 가장 어린 나이의 지정 사진 → 장면 대표 사진 중 가장 오래된 것 → 가장 오래된 사진 */
function coverOf(scenes: GalleryScene[], ages: number[], photos: Photo[]): Photo {
  for (const age of ages) {
    const cover = ageCoverFiles.map(({ file }) => photos.find((item) => item.id === file)).find((item) => item && ageOf(item) === age);
    if (cover) return cover;
  }
  const leads = new Set(scenes.flatMap((scene) => scene.photos.slice(0, 1).map((item) => item.id)));
  return photos.find((item) => leads.has(item.id)) ?? photos[0];
}

/** 사진첩 나이별 묶음, 어린 나이부터. 사진을 더하고 찍은 날을 채우면 묶음은 저절로 다시 나뉜다. */
export async function getAgeGroups(): Promise<AgeGroup[]> {
  const scenes = await getScenes();
  // 찍은 달 오래된 순. sort 는 같은 값의 순서를 지키므로 같은 달은 사진첩 순서대로 남는다.
  const dated = scenes
    .flatMap((scene) => scene.photos)
    .filter((item) => item.taken)
    .sort((a, b) => (a.taken ?? "").localeCompare(b.taken ?? ""));
  const byAge = new Map<number, Photo[]>();
  for (const item of dated) {
    const age = ageOf(item) ?? 0;
    byAge.set(age, [...(byAge.get(age) ?? []), item]);
  }
  const oldest = Math.max(...byAge.keys());

  const chunks: number[][] = [];
  let current: number[] = [];
  let count = 0;
  for (let age = 0; age <= oldest; age += 1) {
    current.push(age);
    count += byAge.get(age)?.length ?? 0;
    if (count >= MIN_PHOTOS_PER_AGE) {
      chunks.push(current);
      current = [];
      count = 0;
    }
  }
  if (current.length > 0) {
    if (chunks.length > 0) chunks[chunks.length - 1].push(...current);
    else chunks.push(current);
  }

  return chunks.map((ages) => {
    const photos = ages.flatMap((age) => byAge.get(age) ?? []);
    const cover = coverOf(scenes, ages, photos);
    return {
      id: `age-${ages[0]}${ages.length > 1 ? `-${ages.at(-1)}` : ""}`,
      ages,
      title: ageTitle(ages),
      photos: [cover, ...photos.filter((item) => item !== cover)],
    };
  });
}

/** 나이 주소(/photos/age/[나이])로 열 수 있는 나이: 0살부터 사진이 있는 가장 많은 나이까지. */
export async function getAgeParams(): Promise<number[]> {
  return (await getAgeGroups()).flatMap((group) => group.ages);
}

/** 그 나이가 든 묶음. 합쳐진 묶음은 어느 나이로 찾아도 같은 묶음이다. 없는 나이면 undefined. */
export async function getPhotosByAge(age: number): Promise<AgeGroup | undefined> {
  return (await getAgeGroups()).find((group) => group.ages.includes(age));
}

/** 나이 묶음 주소. 합쳐진 묶음은 첫 나이 주소를 대표로 쓴다(세~다섯 살 → /photos/age/3). */
export function ageHref(group: AgeGroup): string {
  return `/photos/age/${group.ages[0]}`;
}

/** 나이별 화면에 놓인 순서(지금 → 아기 때)에서 다음 묶음. 가장 어린 묶음 다음은 지금 나이로 돌아간다. */
export async function getNextAgeGroup(id: string): Promise<AgeGroup> {
  const groups = await getAgeGroups();
  const index = groups.findIndex((group) => group.id === id);
  return groups[(index - 1 + groups.length) % groups.length];
}

/**
 * 주제·나이 묶음마다 카카오톡 등에 보이는 공유 미리보기 사진. content/og-images.json 에서 사진과 원본에서 자를 자리를 정하고,
 * node scripts/og-images.mjs 가 photos/ 원본에서 잘라 public/images/og/<id>.jpg(1200×630)로 만든다.
 * 묶음이 새로 생기거나 이름이 바뀌면(사진이 늘어 나이 묶음이 다시 나뉠 때 등) json 에 항목을 더하고 스크립트를 다시 돌린다.
 */
const ogFiles: Record<string, { file: string }> = ogImages;

export type ShareImage = { src: string; alt: string };

function shareImage(id: string): ShareImage {
  const entry = ogFiles[id];
  // 올린 사진이 늘어 나이 묶음이 다시 나뉘면 항목이 없을 수 있다. 그때는 사이트 기본 사진을 쓴다.
  if (!entry) return { src: site.ogImage, alt: heroPhoto.alt };
  const found = fileScenes.flatMap((scene) => scene.photos).find((item) => item.id === entry.file);
  if (!found) throw new Error(`사진첩에 없는 공유 사진: ${entry.file}`);
  return { src: `/images/og/${id}.jpg`, alt: found.alt };
}

/** 일기 한 편(/diaries/[slug])의 공유 사진. 올린 일기는 올릴 때 만든 사진(uploaded)을 쓴다. */
export function getDiaryShareImage(slug: string, uploaded?: { src: string; alt: string }): ShareImage {
  return uploaded ?? shareImage(`diary-${slug}`);
}

/** 주제 페이지(/photos/[group])의 공유 사진 */
export function getGroupShareImage(group: GroupId): ShareImage {
  return shareImage(group);
}

/** 나이 묶음 페이지(/photos/age/[age])의 공유 사진 */
export function getAgeShareImage(group: AgeGroup): ShareImage {
  return shareImage(group.id);
}
