// 차돌이의 일기. 차돌이가 직접 쓴 것처럼 "~다"로 적는다. 화면에서는 lib/diary.ts 의 함수로만 읽는다.
// 휴대폰에서 올리는 기능(2단계)이 생기면 이 파일 대신 데이터베이스에서 읽는다.

export const diaryCategories = ["일상", "산책", "여행", "기념일"] as const;

export type DiaryCategory = (typeof diaryCategories)[number];

export type DiaryEntry = {
  /** 주소(/stories/[slug])에 쓰는 이름. 공유 사진은 content/og-images.json 의 "diary-[slug]". */
  slug: string;
  title: string;
  category: DiaryCategory;
  /** 문단마다 한 줄 */
  body: string[];
  /** 사진첩 사진의 파일 이름. 첫 사진이 대표이고, 일기 날짜는 첫 사진을 찍은 달이다. */
  photos: string[];
};

/** 새 일기를 맨 위에 넣는다. */
export const diaryEntries: DiaryEntry[] = [
  {
    slug: "tree-cushion",
    title: "트리 옆 방석 자리",
    category: "일상",
    body: ["반짝이는 나무 옆에 내 방석이 깔렸다. 여기가 올겨울 명당이다."],
    photos: ["gallery-183", "gallery-184", "gallery-188"],
  },
  {
    slug: "raincoat-cafe",
    title: "우비 입고 카페 가는 길",
    category: "산책",
    body: ["여우 무늬 우비를 입고 카페 문 앞에 섰다. 신사는 비가 와도 약속한 산책을 거르지 않는다."],
    photos: ["gallery-182"],
  },
  {
    slug: "chair-with-sojin",
    title: "소진이와 의자 하나",
    category: "일상",
    body: ["소진이와 의자 하나를 나눠 앉았다. 조용한 친구라 자리를 내주어도 아깝지 않다."],
    photos: ["gallery-185"],
  },
  {
    slug: "maple-walk",
    title: "단풍길을 걸은 날",
    category: "산책",
    body: ["빨간 나무 아래를 지나 솔잎 길까지 걸었다. 좋은 길은 천천히 걸어야 한다."],
    photos: ["gallery-78", "gallery-148", "gallery-150"],
  },
  {
    slug: "rock-with-sodam",
    title: "소담이와 바위 위에서",
    category: "산책",
    body: ["소담이와 바위에 나란히 올랐다. 높은 데 서니 둘 다 제법 늠름했다."],
    photos: ["gallery-186"],
  },
  {
    slug: "mask-day",
    title: "마스크를 쓴 날",
    category: "일상",
    body: ["하얀 마스크를 쓰고 품에 안겼다. 답답했지만 의젓하게 참았다."],
    photos: ["gallery-189"],
  },
  {
    slug: "window-with-hodu",
    title: "호두와 창밖 구경",
    category: "일상",
    body: ["노란 패딩을 입은 호두와 창밖을 봤다. 말은 없어도 심심하지 않았다."],
    photos: ["gallery-58"],
  },
  {
    slug: "waves",
    title: "파도 앞에 선 날",
    category: "여행",
    body: ["파도가 자꾸 뛰어왔다. 뛰지 말라고 했는데 듣지 않았다."],
    photos: ["gallery-67"],
  },
  {
    slug: "green-outfits",
    title: "초록 옷을 맞춰 입은 날",
    category: "기념일",
    body: ["소담이와 초록 옷을 맞춰 입고 소나무 아래 앉았다. 사진 찍을 때는 역시 자세다."],
    photos: ["gallery-60", "gallery-33", "gallery-32"],
  },
  {
    slug: "life-vest-swim",
    title: "구명조끼 입고 헤엄친 날",
    category: "여행",
    body: ["노란 조끼를 입었더니 몸이 둥둥 떴다. 신사는 물에서도 고개를 꼿꼿이 든다.", "나와서는 물안경을 쓴 채로 잠깐 눈을 감았다. 절대 지친 것은 아니다."],
    photos: ["gallery-108", "gallery-107", "gallery-106", "gallery-68"],
  },
  {
    slug: "sea-in-red-harness",
    title: "빨간 하네스를 하고 간 바다",
    category: "여행",
    body: ["모래밭에 앉아 바다를 봤다. 아주 큰 물그릇이었다."],
    photos: ["gallery-92", "gallery-93"],
  },
  {
    slug: "first-summer",
    title: "우리 집에 온 여름",
    category: "기념일",
    body: ["생후 3개월, 새집에 왔다. 아직 작은 솜뭉치지만 신사가 될 참이다."],
    photos: ["gallery-82", "gallery-84"],
  },
];
