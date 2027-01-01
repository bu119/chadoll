// 소개 페이지 "차돌이의 친구들"에 나오는 친구. 보호자 동의를 받은 친구만 넣는다. 막내부터 태어난 해 순으로 둔다. text 는 줄이 넘어가도 되는 자리에서 나눠 적는다.
export const friends: { name: string; birthYear: number; text: string[]; photo: string }[] = [
  { name: "소진이", birthYear: 2023, text: ["차돌이보다 몸집이", "훨씬 큰 말괄량이", "여동생이에요."], photo: "gallery-185" },
  { name: "소담이", birthYear: 2022, text: ["차돌이 오빠를 무척", "좋아하는 애교쟁이예요.", "오빠 곁을 지키는", "든든한", "경호원이기도 해요."], photo: "gallery-186" },
  { name: "토리", birthYear: 2021, text: ["차돌이 형아가 나타나면", "전력 질주로 달려오는,", "인사성 밝은", "동생이에요."], photo: "gallery-34" },
  { name: "호두", birthYear: 2017, text: ["세상 순둥순둥하고", "무던한 안정형", "강아지예요.", "혼자 갈 땐", "동해 번쩍 서해 번쩍", "산책왕,", "차돌이와 갈 땐", "뒤를 지켜 주는", "멋진 의리남이에요."], photo: "gallery-190" },
];
