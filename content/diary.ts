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
    slug: "bone-snack",
    title: "뼈 간식을 문 날",
    category: "일상",
    body: ["뼈 간식을 받았다. 천천히 먹으려고 우선 물고만 있었다. 아무도 못 가져간다."],
    photos: ["gallery-90", "gallery-89"],
  },
  {
    slug: "sunset-path",
    title: "노을 지는 흙길",
    category: "산책",
    body: ["해가 낮아지니 길도 내 털도 같은 색이 됐다. 잠깐 앉아서 구경했다."],
    photos: ["gallery-114", "gallery-73"],
  },
  {
    slug: "squint-smile",
    title: "잔디밭에서 찡긋",
    category: "산책",
    body: ["노란 하네스를 하고 잔디밭에 섰다. 햇살이 눈부셔서 눈을 감았는데 다들 웃는 줄 안다."],
    photos: ["gallery-170"],
  },
  {
    slug: "sunny-terrace",
    title: "햇살 드는 테라스",
    category: "일상",
    body: ["겨울인데 테라스는 따뜻했다. 사람 겉옷은 역시 앉으라고 있는 것이다."],
    photos: ["gallery-38", "gallery-39", "gallery-40"],
  },
  {
    slug: "forest-bench",
    title: "숲속 평상에서",
    category: "산책",
    body: ["나무가 많은 곳에 앉아 바람 냄새를 맡았다. 조용해서 마음에 들었다."],
    photos: ["gallery-43", "gallery-42", "gallery-44"],
  },
  {
    slug: "wooden-bridge",
    title: "나무 데크 길",
    category: "산책",
    body: ["나무 길을 걸으면 발소리가 톡톡 난다. 그 소리가 좋아서 앞장섰다."],
    photos: ["gallery-80", "gallery-97"],
  },
  {
    slug: "red-ribbon",
    title: "빨간 리본을 맨 날",
    category: "일상",
    body: ["체크무늬 손수건에 빨간 리본까지 맸다. 뒤에서 누가 뛰어놀아도 나는 자세를 지켰다."],
    photos: ["gallery-165"],
  },
  {
    slug: "sunset-lawn",
    title: "노을빛 잔디밭",
    category: "산책",
    body: ["하얀 털옷을 입고 잔디밭에 앉았다. 옆얼굴도 잘 나온다기에 옆도 봐 주었다."],
    photos: ["gallery-160", "gallery-161", "gallery-162"],
  },
  {
    slug: "mint-scarf",
    title: "낙엽 밟는 소리",
    category: "산책",
    body: ["민트색 스카프를 하고 낙엽을 밟았다. 바스락거리는 건 봐준다. 뛰어다니지는 않으니까."],
    photos: ["gallery-158", "gallery-159"],
  },
  {
    slug: "green-tent",
    title: "초록 텐트 안에서",
    category: "여행",
    body: ["텐트 안에 들어가니 나까지 초록색이 됐다. 담요도 있으니 오늘은 여기가 내 방이다."],
    photos: ["gallery-155"],
  },
  {
    slug: "sunny-nap",
    title: "햇살 덮고 낮잠",
    category: "일상",
    body: ["담요 위로 햇살이 들어왔다. 눈만 잠깐 감으려고 했는데 잘 안 됐다."],
    photos: ["gallery-146"],
  },
  {
    slug: "lap-view",
    title: "무릎 위 자리",
    category: "일상",
    body: ["체크무늬 리본을 매고 무릎 위에 앉았다. 높고 따뜻해서 내려갈 까닭이 없었다."],
    photos: ["gallery-180"],
  },
  {
    slug: "bow-tie",
    title: "나비넥타이를 한 날",
    category: "일상",
    body: ["하늘색 나비넥타이를 하고 벤치에 앉았다. 신사는 앉는 자리도 고른다."],
    photos: ["gallery-144"],
  },
  {
    slug: "hair-roll",
    title: "분홍 헤어롤",
    category: "일상",
    body: ["분홍색 헤어롤을 잡았다. 간식은 아니었지만 놓아주기에는 아까웠다."],
    photos: ["gallery-145"],
  },
  {
    slug: "sea-in-red-harness",
    title: "빨간 하네스를 하고 간 바다",
    category: "여행",
    body: ["모래밭에 앉아 바다를 봤다. 아주 큰 물그릇이었다."],
    photos: ["gallery-92", "gallery-93"],
  },
  {
    slug: "lakeside-deck",
    title: "호숫가 데크",
    category: "산책",
    body: ["물이 보이는 길을 걸었다. 바람이 시원해서 눈을 감고 한참 맡았다."],
    photos: ["gallery-140", "gallery-141", "gallery-142"],
  },
  {
    slug: "cherry-petals",
    title: "벚꽃잎이 깔린 길",
    category: "산책",
    body: ["길에 하얀 꽃잎이 잔뜩 떨어져 있었다. 하나 맛볼까 하다가 웃기만 했다."],
    photos: ["gallery-125", "gallery-127"],
  },
  {
    slug: "running-spring",
    title: "봄날에 달린 날",
    category: "산책",
    body: ["햇살이 좋아서 달렸다. 뛰지 말라는 말은 나중에 배웠다."],
    photos: ["gallery-134", "gallery-136", "gallery-135"],
  },
  {
    slug: "snack-hunter",
    title: "간식을 물고 나온 날",
    category: "일상",
    body: ["간식을 물고 문틈으로 나왔다. 몸은 작아도 할 일은 안다."],
    photos: ["gallery-171"],
  },
  {
    slug: "first-summer",
    title: "우리 집에 온 여름",
    category: "기념일",
    body: ["생후 3개월, 새집에 왔다. 아직 작은 솜뭉치지만 신사가 될 참이다."],
    photos: ["gallery-82", "gallery-84"],
  },
];
