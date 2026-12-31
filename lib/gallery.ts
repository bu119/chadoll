import ogImages from "@/content/og-images.json";
import photoDates from "@/content/photo-dates.json";
import { getTakenDate, koreanAge } from "@/lib/date";
import type { TraitId } from "@/lib/site";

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
export type MomentPhoto = Photo & { scene: string };

/** 사진첩의 한 장면. 사진은 찍은 달 오래된 순이다. */
export type GalleryScene = {
  id: SceneId;
  title: string;
  photos: Photo[];
};

/** 전체 보기에서 주제를 놓는 방식 (components/moments/TopicPreview.tsx) */
export type GroupLayout = "lead-left" | "lead-right" | "row";

const size = { width: 1200, height: 1600 };

/** 파일 이름은 scripts/resize-photos.mjs 의 표와 같아야 한다. */
function photo(file: string, alt: string, { focus }: { focus?: Photo["focus"] } = {}): Photo {
  const taken = takenDates[file];
  return {
    id: file,
    src: `/images/home/${file}.jpg`,
    alt,
    ...size,
    ...(taken ? { taken } : {}),
    ...(focus ? { focus } : {}),
  };
}

/** 표지 사진 */
export const heroPhoto: Photo = photo("main", "복슬복슬한 털을 뽐내며 정면을 보고 활짝 웃는 차돌이");

/** 프로필 옆에 두는 사진 */
export const profilePhoto: Photo = photo("gallery-50", "단풍 든 공원 잔디밭에서 정면을 보며 활짝 웃는 차돌이");

/** "차돌이는요" 소개 다섯 칸의 사진 */
export const traitPhotos: Record<TraitId, Photo> = {
  snack: photo("gallery-104", "'차돌' 이름표 하네스를 하고 뼈 간식을 꼭 문 차돌이"),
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

const scenes: GalleryScene[] = [
  {
    id: "puppy",
    title: "솜뭉치 시절",
    photos: [
      photo("gallery-82", "알록달록한 담요 위에서 혀를 내밀고 활짝 웃는 아기 차돌이"),
      photo("gallery-84", "손 아래에서 고개를 갸웃하며 올려다보는 아기 차돌이"),
      photo("gallery-98", "마룻바닥에 엎드려 손바닥에 얼굴을 묻은 아기 차돌이"),
      photo("gallery-112", "마룻바닥에 엎드려 손가락에 코를 대는 아기 차돌이"),
      photo("gallery-83", "마룻바닥에 얌전히 앉아 아래를 내려다보는 아기 차돌이"),
      photo("gallery-85", "하얀 바닥에 앉아 이쪽을 보는 솜뭉치 같은 아기 차돌이"),
      photo("gallery-121", "종이 상자 밖으로 얼굴을 내민 아기 차돌이", { focus: "top" }),
      photo("gallery-171", "문틈 사이로 간식을 물고 나오는 회색 솜뭉치 아기 차돌이"),
      photo("gallery-172", "신문지 위에 옆으로 누워 곤히 자는 아기 차돌이"),
      photo("gallery-173", "땡땡이 방석에 턱을 괴고 이쪽을 보는 아기 차돌이"),
      photo("gallery-174", "땡땡이 담요 아래에서 고개를 내밀고 올려다보는 아기 차돌이"),
      photo("gallery-175", "마룻바닥에 앉아 이쪽을 바라보는 아기 차돌이", { focus: "top" }),
      photo("gallery-176", "하얀 마룻바닥에서 꼬리를 말아 올리고 서 있는 아기 차돌이"),
      photo("gallery-177", "나무 문 옆에 기대어 이쪽을 바라보는 아기 차돌이"),
      photo("gallery-178", "문턱에 앞발을 걸치고 옆을 바라보는 아기 차돌이"),
      photo("gallery-81", "까만 눈으로 이쪽을 가만히 바라보는 어린 차돌이 얼굴"),
      photo("gallery-122", "벌러덩 누워 보호자 손을 꼭 잡은 아기 차돌이"),
      photo("gallery-86", "담요 위에 엎드려 뼈 간식을 앞에 둔 어린 차돌이"),
      photo("gallery-123", "얼룩말 무늬 담요 앞에서 올려다보는 어린 차돌이"),
      photo("gallery-134", "아파트 단지 산책길을 신나게 달려오는 차돌이"),
      photo("gallery-135", "보도블록 위를 혀를 내밀고 달려오는 차돌이"),
      photo("gallery-136", "햇살 아래 보도블록에 엎드려 혀를 내민 차돌이"),
    ],
  },
  {
    id: "age-one",
    title: "한 살",
    photos: [
      photo("gallery-125", "벚꽃잎이 떨어진 보도블록에 앉아 입을 벌리고 웃는 차돌이"),
      photo("gallery-126", "벚꽃잎 깔린 길에 앉아 올려다보며 웃는 차돌이"),
      photo("gallery-127", "벚꽃잎 길에서 무릎 앞으로 다가와 활짝 웃는 차돌이"),
      photo("gallery-124", "하얀 털옷을 입고 귀를 쫑긋 세운 어린 차돌이"),
      photo("gallery-140", "호숫가 데크 난간 앞에서 혀를 내밀고 웃는 차돌이"),
      photo("gallery-87", "땡땡이 가방 밖으로 얼굴만 내밀고 조는 차돌이"),
      photo("gallery-88", "흙바닥 위에서 입을 벌리고 올려다보는 차돌이 얼굴"),
      photo("gallery-91", "카페 테라스에서 바람에 귀털을 날리며 호수를 바라보는 차돌이"),
      photo("gallery-141", "호숫가 데크에서 눈을 감고 바람을 맞는 차돌이"),
      photo("gallery-142", "호숫가 데크에서 꼬리를 세우고 올려다보며 웃는 차돌이"),
    ],
  },
  {
    id: "age-two",
    title: "두 살",
    photos: [
      photo("gallery-137", "나무 옆 흙길에서 활짝 웃는 차돌이"),
      photo("gallery-138", "보도블록 위에서 꼬리를 세우고 뒤돌아 웃는 차돌이"),
      photo("gallery-139", "복슬복슬한 꼬리를 세우고 고개를 돌려 웃는 차돌이"),
      photo("gallery-143", "호수가 보이는 데크 난간 앞에서 웃는 차돌이"),
      photo("gallery-128", "빨간 하네스를 하고 파도 치는 모래사장을 걸어가는 차돌이"),
      photo("gallery-92", "빨간 하네스를 하고 모래사장에 앉아 바다 쪽을 보는 차돌이"),
      photo("gallery-93", "빨간 하네스를 하고 모래사장에 서서 바다를 바라보는 차돌이"),
      photo("gallery-94", "빨간 하네스를 하고 흙길에서 혀를 내밀며 올려다보는 차돌이", { focus: "top" }),
      photo("gallery-129", "파란 패딩을 입고 보호자 손에 앞발을 올린 차돌이"),
      photo("gallery-130", "마른 잔디 돌길에 앉아 활짝 웃는 차돌이"),
      photo("gallery-131", "돌길 위에서 혀를 내밀고 올려다보는 차돌이 얼굴"),
      photo("gallery-145", "꽃무늬 이불 위에서 분홍 헤어롤을 앞발로 잡고 씹는 차돌이"),
    ],
  },
  {
    id: "spring",
    title: "봄",
    photos: [
      photo("gallery-170", "노란 하네스를 하고 공원 잔디밭에서 눈을 감고 활짝 웃는 차돌이"),
      photo("gallery-168", "노란 하네스를 하고 공원 돌길 옆에서 혀를 내밀며 활짝 웃는 차돌이 얼굴", { focus: "top" }),
      photo("gallery-64", "나무가 우거진 공원 잔디밭에 얌전히 앉은 차돌이"),
      photo("gallery-65", "노란 하네스에 손수건을 두르고 옆을 바라보는 차돌이"),
      photo("gallery-71", "혀를 내밀고 활짝 웃는 차돌이 얼굴"),
      photo("gallery-72", "초록 나무를 배경으로 옆을 바라보는 차돌이 얼굴"),
      photo("gallery-113", "마른 잔디 돌길에서 혀를 내밀고 옆을 보는 차돌이"),
      photo("gallery-114", "노을빛 흙길에 앉아 활짝 웃는 차돌이"),
      photo("gallery-73", "햇살 아래 복슬복슬한 털로 앉아 웃는 차돌이"),
      photo("gallery-62", "햇살 드는 초록 잔디밭 돌길 위에 선 차돌이"),
      photo("gallery-63", "초록 잔디에 앉아 노란 하네스를 하고 하늘을 올려다보는 차돌이"),
    ],
  },
  {
    id: "summer",
    title: "여름",
    photos: [
      photo("gallery-163", "하늘색 하네스를 하고 초록 잔디 앞에서 활짝 웃는 차돌이", { focus: "top" }),
      photo("gallery-164", "분홍 줄을 매고 잔디밭 가장자리에 서서 웃는 차돌이", { focus: "top" }),
      photo("gallery-66", "구름 낀 하늘 아래 잔디밭에서 웃는 차돌이"),
      photo("gallery-31", "해 질 녘 공원에서 분홍 하네스를 하고 옆을 바라보는 차돌이"),
    ],
  },
  {
    id: "autumn",
    title: "가을",
    photos: [
      photo("gallery-158", "낙엽 떨어진 잔디밭에서 민트색 스카프를 하고 꼬리를 세운 채 서 있는 차돌이"),
      photo("gallery-159", "햇살 드는 잔디밭에서 민트색 스카프를 하고 걸어오는 차돌이"),
      photo("gallery-44", "숲속에서 정면을 보며 웃는 차돌이"),
      photo("gallery-42", "숲길에서 먼 곳을 바라보는 차돌이 옆얼굴"),
      photo("gallery-43", "숲속 평상 위에서 활짝 웃는 차돌이"),
      photo("gallery-79", "주황빛 단풍잎이 수북이 쌓인 곳에 들어간 차돌이"),
      photo("gallery-14", "초록 공원에서 분홍 하네스를 하고 뒤돌아보는 차돌이"),
      photo("gallery-04", "가로수길에서 혀를 내밀고 웃는 차돌이"),
      photo("gallery-54", "잔디밭을 가로질러 달려오는 차돌이"),
      photo("gallery-53", "잔디밭에서 이쪽으로 신나게 달려오는 차돌이"),
      photo("gallery-13", "햇살 드는 푸른 풀밭에 서서 옆을 바라보는 차돌이"),
      photo("gallery-12", "햇살이 드는 잔디밭에서 산책 중인 차돌이"),
      photo("gallery-11", "넓은 잔디밭을 신나게 달려오는 차돌이"),
      photo("gallery-03", "알록달록한 단풍을 배경으로 잔디밭에 서 있는 차돌이"),
      photo("gallery-48", "단풍 든 공원에서 활짝 웃으며 서 있는 차돌이"),
      photo("gallery-49", "단풍 든 공원 잔디밭에서 뒤돌아보는 차돌이"),
      photo("gallery-02", "단풍 든 공원 잔디밭을 걸어오며 이쪽을 보는 차돌이"),
      photo("gallery-78", "빨갛게 물든 단풍나무 아래 낙엽 길에 선 차돌이"),
      photo("gallery-05", "노란 낙엽이 떨어진 길에서 뒤돌아보는 차돌이"),
      photo("gallery-148", "솔잎 깔린 흙길에서 고개를 들어 이쪽을 올려다보는 차돌이"),
      photo("gallery-150", "알록달록한 낙엽 위에 서서 옆을 바라보는 차돌이"),
      photo("gallery-149", "알록달록한 낙엽 위에 서서 이쪽을 바라보는 차돌이"),
      photo("gallery-01", "공원 돌길을 따라 씩씩하게 걸어오는 차돌이"),
    ],
  },
  {
    id: "winter",
    title: "겨울",
    photos: [
      photo("gallery-151", "파란 겨울 하늘 아래 무릎에 앉아 활짝 웃는 차돌이"),
      photo("gallery-80", "나무 데크 길에서 활짝 웃으며 다가오는 차돌이"),
      photo("gallery-97", "나무 데크 위에서 혀를 내밀고 활짝 웃는 차돌이"),
      photo("gallery-167", "햇살 드는 마른 잔디밭에 앉아 정면을 보며 웃는 차돌이"),
      photo("gallery-35", "분홍 털모자를 쓰고 잔디밭에 서 있는 차돌이"),
      photo("gallery-132", "햇살 드는 마른 잔디밭에 서서 옆을 바라보는 차돌이"),
      photo("gallery-133", "흙길에서 혀로 코를 핥으며 서 있는 차돌이"),
      photo("gallery-181", "솔잎이 깔린 마른 땅에서 리드줄을 하고 뒤돌아보는 차돌이"),
      photo("gallery-187", "노란 선 옆 보도블록 길을 걷는 차돌이"),
    ],
  },
  {
    id: "rain",
    title: "비 오는 날",
    photos: [
      photo("gallery-45", "우비를 입고 회색 보도 위를 걷다 돌아보는 차돌이"),
      photo("gallery-46", "우비를 입고 젖은 보도블록 위에서 올려다보는 차돌이"),
      photo("gallery-47", "비 오는 날 빨간 무늬 우비를 입고 산책하는 차돌이"),
      photo("gallery-182", "여우 무늬 우비를 입고 카페 문 앞에서 들어가자는 듯 돌아보는 차돌이"),
    ],
  },
  {
    id: "sea",
    title: "바다",
    photos: [
      photo("gallery-108", "노란 구명조끼를 입고 바다에 떠서 이쪽을 보는 차돌이"),
      photo("gallery-68", "파란 파라솔 아래에서 물안경을 쓰고 눈을 감은 차돌이"),
      photo("gallery-106", "품에 안겨 바다 쪽을 바라보는 차돌이 옆얼굴"),
      photo("gallery-107", "노란 구명조끼를 입고 바다에서 헤엄치는 차돌이"),
      photo("gallery-109", "바닷가 평상에 엎드려 앞발에 얼굴을 묻고 자는 차돌이"),
      photo("gallery-67", "파도가 밀려오는 모래사장에 선 차돌이"),
      photo("gallery-99", "노란 구명조끼 위로 얼굴을 내민 차돌이"),
      photo("gallery-100", "분홍 수건을 두르고 바다 쪽을 바라보는 차돌이"),
    ],
  },
  {
    id: "cafe",
    title: "카페",
    photos: [
      photo("gallery-38", "햇살 드는 나무 데크 위에 서서 올려다보는 차돌이"),
      photo("gallery-39", "테라스 의자에 놓인 겉옷 옆에 앉은 차돌이"),
      photo("gallery-40", "햇살 드는 테라스에서 혀로 코를 핥는 차돌이"),
      photo("gallery-41", "햇살에 눈을 감고 혀를 내민 차돌이"),
      photo("gallery-169", "카페 창가 의자 위 무릎에 앉아 활짝 웃는 차돌이", { focus: "top" }),
      photo("gallery-103", "카페 의자 등받이에 턱을 괴고 꾸벅꾸벅 조는 차돌이"),
      photo("gallery-75", "빵이 담긴 접시 앞 의자에 앉아 웃는 차돌이"),
      photo("gallery-101", "식탁 의자에 앉아 고개를 갸우뚱하며 올려다보는 차돌이"),
      photo("gallery-166", "노란 목도리를 하고 카페 바닥 매트 위에 서서 혀를 내밀고 활짝 웃는 차돌이"),
      photo("gallery-74", "카페 소파 자리에서 고개를 내밀고 웃는 차돌이"),
      photo("gallery-28", "깃 달린 옷을 입고 카페 의자 방석에 앉은 차돌이"),
      photo("gallery-30", "카페 둥근 러그 위에서 웃으며 서 있는 차돌이"),
      photo("gallery-57", "털을 짧게 다듬고 분홍 하네스를 한 채 카페 러그 위에 선 차돌이"),
      photo("gallery-22", "카페 매트에 얌전히 앉아 간식 통을 든 손을 올려다보는 차돌이"),
      photo("gallery-23", "카페에서 쓰다듬을 받으며 웃는 차돌이"),
      photo("gallery-08", "카페 바닥에서 혀를 내밀고 신난 차돌이"),
      photo("gallery-09", "카페 테이블 앞에 앉아 활짝 웃는 차돌이"),
      photo("gallery-10", "카페에서 아이스커피 뒤로 얌전히 앉아 바라보는 차돌이"),
      photo("gallery-188", "초록 옷을 입고 카페 나무 의자 옆에서 웃는 차돌이"),
      photo("gallery-184", "카페 둥근 러그에 엎드려 보호자 손을 잡고 쉬는 차돌이"),
      photo("gallery-183", "크리스마스트리 앞 방석에 엎드려 옆을 바라보는 차돌이"),
    ],
  },
  {
    id: "picnic",
    title: "소풍",
    photos: [
      photo("gallery-155", "초록 텐트 안 담요 위에 엎드려 웃는 차돌이"),
      photo("gallery-157", "잔디밭에 편 돗자리 위에 앉아 혀를 내밀고 활짝 웃는 차돌이", { focus: "top" }),
      photo("gallery-77", "체크무늬 돗자리에 앉아 활짝 웃는 차돌이"),
      photo("gallery-102", "민트색 테두리 담요를 두르고 하늘을 올려다보는 차돌이"),
      photo("gallery-76", "꽃무늬 돗자리 위에서 옆을 바라보며 웃는 차돌이"),
      photo("gallery-17", "민트색 돗자리에 앉아 눈을 감고 활짝 웃는 차돌이"),
      photo("gallery-21", "소풍 나온 잔디밭에서 친구들 사이에 서 있는 차돌이"),
      photo("gallery-20", "체크무늬 돗자리 위에 서서 활짝 웃는 차돌이"),
      photo("gallery-26", "소풍 돗자리 위에서 고개를 들어 올려다보는 차돌이"),
      photo("gallery-18", "풀밭에 편 돗자리 위에 엎드려 쉬는 차돌이"),
      photo("gallery-27", "체크무늬 돗자리 옆 잔디밭을 걸어오며 웃는 차돌이"),
      photo("gallery-117", "보라색 하트 무늬 돗자리에 엎드려 옆을 바라보는 차돌이"),
    ],
  },
  {
    id: "dressed",
    title: "멋 낸 날",
    photos: [
      photo("gallery-144", "하늘색 나비넥타이를 하고 벤치에 앉아 웃는 차돌이"),
      photo("gallery-180", "체크무늬 리본을 하고 무릎 위에서 활짝 웃는 차돌이", { focus: "top" }),
      photo("gallery-152", "주황 배경 앞 하얀 털 방석에 앉아 나비 리본 칼라를 하고 옆을 보며 웃는 차돌이"),
      photo("gallery-153", "주황 배경 앞에서 나비 리본 칼라를 하고 고개를 갸웃하며 웃는 차돌이"),
      photo("gallery-154", "주황 배경 앞에서 나비 리본 칼라를 하고 정면을 보며 웃는 차돌이"),
      photo("gallery-156", "하늘색 배경 앞 나무 의자에 앉아 빨간 리본 세일러 칼라를 하고 활짝 웃는 차돌이", { focus: "top" }),
      photo("gallery-160", "하얀 털옷에 '차돌' 이름표를 하고 잔디밭에 앉아 웃는 차돌이"),
      photo("gallery-161", "하얀 털옷을 입고 잔디밭에 앉아 하늘을 올려다보는 차돌이"),
      photo("gallery-162", "노을빛을 받으며 하얀 털옷을 입고 옆을 바라보는 차돌이 얼굴", { focus: "top" }),
      photo("gallery-165", "체크무늬 손수건에 빨간 리본을 매고 잔디밭에서 활짝 웃는 차돌이", { focus: "top" }),
      photo("gallery-70", "단풍잎 장식 사이에서 고개를 갸웃하며 웃는 차돌이"),
      photo("gallery-37", "크리스마스트리 앞 하얀 러그에 앉은 차돌이"),
      photo("gallery-95", "크리스마스트리 앞 하얀 털 러그에 엎드려 활짝 웃는 차돌이"),
      photo("gallery-96", "크리스마스트리 옆 하얀 털 러그에 앉아 옆을 바라보는 차돌이"),
      photo("gallery-116", "반짝이는 하늘색 배경 앞에 앉아 옆을 보며 웃는 차돌이"),
      photo("gallery-69", "반짝이는 배경 앞 하얀 털 방석에 앉아 웃는 차돌이"),
      photo("gallery-110", "동그란 안경을 쓰고 의자에 앉은 선비 차돌이"),
      photo("gallery-105", "분홍 꽃벽 앞에서 노란 하네스를 하고 정면을 보는 차돌이"),
      photo("gallery-33", "초록 리본을 달고 초록 옷을 입은 채 웃는 차돌이"),
      photo("gallery-32", "초록 리본을 양쪽에 달고 웃는 차돌이 옆얼굴"),
    ],
  },
  {
    id: "snack",
    title: "간식 사냥꾼",
    photos: [
      photo("gallery-89", "뼈 간식을 물고 옆을 바라보는 차돌이"),
      photo("gallery-90", "뼈 간식을 입에 물고 정면을 보는 차돌이"),
      photo("gallery-104", "'차돌' 이름표 하네스를 하고 뼈 간식을 꼭 문 차돌이"),
      photo("gallery-15", "주황 조끼를 입고 산책하다 뼈 간식을 물고 올려다보는 차돌이"),
    ],
  },
  {
    id: "rest",
    title: "쉬는 시간",
    photos: [
      photo("gallery-179", "털을 짧게 다듬고 갈색 인형을 앞발로 꼭 안은 차돌이", { focus: "top" }),
      photo("gallery-146", "하늘색 담요 위에서 햇살을 받으며 조는 차돌이"),
      photo("gallery-120", "혀를 살짝 내밀고 활짝 웃는 차돌이 얼굴"),
      photo("gallery-111", "노란 하네스를 하고 앞발을 베고 곤히 자는 차돌이"),
      photo("gallery-118", "체크무늬 포대기 밖으로 얼굴만 내밀고 꾸벅꾸벅 조는 차돌이"),
      photo("gallery-119", "보호자 품의 포대기 안에서 눈을 반쯤 감고 조는 차돌이"),
      photo("gallery-115", "창가 소파의 가방 위에 엎드려 활짝 웃는 차돌이"),
      photo("gallery-189", "하얀 마스크를 쓰고 품에 안긴 차돌이 얼굴"),
    ],
  },
  {
    id: "friends",
    title: "친구들",
    photos: [
      photo("gallery-61", "잔디밭에서 호두와 나란히 앉은 차돌이"),
      photo("gallery-34", "유모차에 하얀 친구 토리와 나란히 탄 차돌이"),
      photo("gallery-60", "소나무 아래에서 초록 옷을 맞춰 입은 소담이와 나란히 앉은 차돌이"),
      photo("gallery-59", "햇살 드는 흙길에서 소담이, 호두와 나란히 선 차돌이"),
      photo("gallery-58", "카페 의자 위에서 노란 패딩을 입은 호두와 함께 창밖을 보는 차돌이"),
      photo("gallery-25", "탁자 옆에서 토리, 소담이와 함께 고개를 내민 차돌이"),
      photo("gallery-186", "공원 바위 위에 소담이와 나란히 선 차돌이"),
      photo("gallery-185", "카페 의자 위에서 하얀 친구 소진이와 함께 앉은 차돌이", { focus: "top" }),
    ],
  },
];

/**
 * 사진첩 주제. "차돌이가 어디서 무엇을 하고 있나" 한 가지 기준으로 나눈다. 주제 버튼과 사진첩, 홈에 이 순서대로 놓는다.
 * 사진은 장면 하나에, 장면은 주제 하나에만 속한다. 장면이 하나뿐인 주제는 장면 이름을 주제 이름과 같게 한다.
 * id 는 주제별 페이지 주소(/moments/[id])로 쓴다. "age" 는 나이별 보기 주소(/moments/age)라서 id 로 쓰지 않는다.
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

function findScene(id: SceneId): GalleryScene {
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

export function getSceneGroups(): SceneGroup[] {
  return sceneGroups.map(({ id, title, seoLine, seoDescription, layout, scenes: sceneIds, preview, cover }) => {
    const list = sceneIds.map(findScene);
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
export function getPhotoCount(): number {
  return scenes.reduce((sum, scene) => sum + scene.photos.length, 0);
}

/** 주제 하나. 없는 주제면 undefined. */
export function getSceneGroup(id: string): SceneGroup | undefined {
  return getSceneGroups().find((group) => group.id === id);
}

/** 주제 순서에서 다음 주제. 마지막 주제 다음은 첫 주제로 돌아간다. */
export function getNextGroup(group: GroupId): SceneGroup {
  const groups = getSceneGroups();
  const index = groups.findIndex((item) => item.id === group);
  return groups[(index + 1) % groups.length];
}

/** 파일 이름으로 사진 찾기. 사진첩에 없으면 빌드 에러로 알린다. */
export function getPhoto(file: string): Photo {
  const found = scenes.flatMap((scene) => scene.photos).find((item) => item.id === file);
  if (!found) throw new Error(`사진첩에 없는 사진: ${file}`);
  return found;
}

/**
 * 홈 "해마다 N월의 차돌이"에서 먼저 고를 사진. 한 해에 한 장씩이고, 고르지 않은 해는 그달 첫 사진을 쓴다.
 * 찍은 달은 사진에서 읽으므로 파일 이름만 적는다.
 */
const monthPicks = new Set(["gallery-81", "gallery-90", "gallery-60", "gallery-58", "gallery-181"]);

/** 홈에 나란히 놓는 이맘때 사진 수 */
const MONTH_PHOTOS = 5;

export type MonthPhoto = Photo & { taken: string };

/** 지난 해들의 같은 달 사진, 오래된 순. 가까운 해부터 한 장씩 고르고, 해가 모자라는 달은 같은 해 사진으로 채운다. */
export function getPhotosOfMonth(month: number): MonthPhoto[] {
  const photos = scenes
    .flatMap((scene) => scene.photos)
    .flatMap<MonthPhoto>((item) => (item.taken && Number(item.taken.slice(5, 7)) === month ? [{ ...item, taken: item.taken }] : []))
    .sort((a, b) => Number(monthPicks.has(b.id)) - Number(monthPicks.has(a.id)));
  const years = [...new Set(photos.map((item) => item.taken.slice(0, 4)))].sort().reverse();
  const first = years.flatMap((year) => photos.find((item) => item.taken.startsWith(year)) ?? []);
  const rest = photos.filter((item) => !first.includes(item));
  return [...first, ...rest].slice(0, MONTH_PHOTOS).sort((a, b) => a.taken.localeCompare(b.taken));
}

/** 장면들을 순서대로 한 줄로 편다. */
function toMomentPhotos(list: GalleryScene[]): MomentPhoto[] {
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
  { file: "gallery-125", note: "벚꽃잎 길 첫 봄나들이" }, // 2015-04 1살 (첫 돌 무렵)
  { file: "gallery-94", note: "공원 산책" }, // 2016-08 2살
  { file: "gallery-144", note: "나비넥타이 신사" }, // 2017-06 3살
  { file: "gallery-180", note: "체크 리본 하고 무릎 위에서" }, // 2018-06 4살
  { file: "gallery-158", note: "민트 스카프 가을 산책" }, // 2019-11 5살
  { file: "gallery-151", note: "무릎 위에서 쉬는 겨울 산책" }, // 2021-02 6살
  { file: "gallery-44", note: "숲길 산책" }, // 2021-11 7살
  { file: "gallery-120", note: "활짝 웃는 얼굴" }, // 2023-02 8살
  { file: "gallery-95", note: "크리스마스트리 앞에서" }, // 2023-11 9살
  { file: "gallery-32", note: "초록 리본 단 날" }, // 2024-12 10살
  { file: "gallery-74", note: "카페 소파에서 활짝" }, // 2026-02 11살
  { file: "gallery-08", note: "오늘도 간식 사냥 중" }, // 2026-10 12살 (지금)
];

export type GrowthPhoto = MomentPhoto & { taken: string; note: string };

/** 사진 찍은 달로 계산한 그때 나이. 찍은 날이 없으면 null. */
function ageOf(item: Photo): number | null {
  return item.taken ? getTakenDate(item.taken).age : null;
}

/** ABOUT "솜뭉치에서 신사로": 나이별 대표 사진을 오래된 순서로. */
export function getGrowthPhotos(): GrowthPhoto[] {
  const all = toMomentPhotos(scenes);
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
  /** 묶음에 든 나이 (예: [3, 4, 5]). 주소(/moments/age/[나이])는 이 나이 모두 같은 묶음을 보여준다. */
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
function coverOf(ages: number[], photos: Photo[]): Photo {
  for (const age of ages) {
    const cover = ageCoverFiles.map(({ file }) => photos.find((item) => item.id === file)).find((item) => item && ageOf(item) === age);
    if (cover) return cover;
  }
  const leads = new Set(scenes.map((scene) => scene.photos[0].id));
  return photos.find((item) => leads.has(item.id)) ?? photos[0];
}

let ageGroups: AgeGroup[] | undefined;

/** 사진첩 나이별 묶음, 어린 나이부터. 사진을 더하고 찍은 날을 채우면 묶음은 저절로 다시 나뉜다. */
export function getAgeGroups(): AgeGroup[] {
  if (ageGroups) return ageGroups;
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

  ageGroups = chunks.map((ages) => {
    const photos = ages.flatMap((age) => byAge.get(age) ?? []);
    const cover = coverOf(ages, photos);
    return {
      id: `age-${ages[0]}${ages.length > 1 ? `-${ages.at(-1)}` : ""}`,
      ages,
      title: ageTitle(ages),
      photos: [cover, ...photos.filter((item) => item !== cover)],
    };
  });
  return ageGroups;
}

/** 나이 주소(/moments/age/[나이])로 열 수 있는 나이: 0살부터 사진이 있는 가장 많은 나이까지. */
export function getAgeParams(): number[] {
  return getAgeGroups().flatMap((group) => group.ages);
}

/** 그 나이가 든 묶음. 합쳐진 묶음은 어느 나이로 찾아도 같은 묶음이다. 없는 나이면 undefined. */
export function getMomentsByAge(age: number): AgeGroup | undefined {
  return getAgeGroups().find((group) => group.ages.includes(age));
}

/** 나이 묶음 주소. 합쳐진 묶음은 첫 나이 주소를 대표로 쓴다(세~다섯 살 → /moments/age/3). */
export function ageHref(group: AgeGroup): string {
  return `/moments/age/${group.ages[0]}`;
}

/** 나이별 화면에 놓인 순서(지금 → 아기 때)에서 다음 묶음. 가장 어린 묶음 다음은 지금 나이로 돌아간다. */
export function getNextAgeGroup(id: string): AgeGroup {
  const groups = getAgeGroups();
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
  if (!entry) throw new Error(`공유 사진이 없는 묶음: ${id} (content/og-images.json 에 더하고 node scripts/og-images.mjs)`);
  const found = scenes.flatMap((scene) => scene.photos).find((item) => item.id === entry.file);
  if (!found) throw new Error(`사진첩에 없는 공유 사진: ${entry.file}`);
  return { src: `/images/og/${id}.jpg`, alt: found.alt };
}

/** 일기 한 편(/stories/[slug])의 공유 사진 */
export function getDiaryShareImage(slug: string): ShareImage {
  return shareImage(`diary-${slug}`);
}

/** 주제 페이지(/moments/[group])의 공유 사진 */
export function getGroupShareImage(group: GroupId): ShareImage {
  return shareImage(group);
}

/** 나이 묶음 페이지(/moments/age/[age])의 공유 사진 */
export function getAgeShareImage(group: AgeGroup): ShareImage {
  return shareImage(group.id);
}
