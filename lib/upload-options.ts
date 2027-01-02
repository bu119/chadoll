// 올리기 화면과 서버 검사가 같이 쓰는 값. 브라우저에서도 읽으므로 서버 전용 코드는 가져오지 않는다.

import { chadol } from "@/lib/site";

export const MAX_PHOTOS = 10;

/** 올릴 때 고르는 사진첩 자리. id 는 lib/gallery.ts 의 주제와 같고, "비 오는 날"만 산책 안의 장면이다. */
export const uploadTopics = [
  { id: "baby", title: "아기 차돌" },
  { id: "walks", title: "산책" },
  { id: "rain", title: "비 오는 날" },
  { id: "sea", title: "바다" },
  { id: "cafe", title: "카페" },
  { id: "picnic", title: "소풍" },
  { id: "dressed", title: "멋 낸 날" },
  { id: "snack", title: "간식 사냥꾼" },
  { id: "rest", title: "쉬는 시간" },
  { id: "friends", title: "친구들" },
] as const;

const SEASONS = ["winter", "spring", "summer", "autumn"];
const BABY_SCENES = ["puppy", "age-one", "age-two"];

/** 찍은 날("YYYY-MM-DD")의 만 나이 */
function ageOn(taken: string): number {
  const [year, month] = taken.split("-").map(Number);
  return year - chadol.birth.year - (month >= chadol.birth.month ? 0 : 1);
}

/** 고른 자리와 찍은 날로 정해지는 장면. 산책은 계절로, 아기 차돌은 나이로 나뉜다. */
export function sceneOf(topic: string, taken: string): string {
  if (topic === "walks") return SEASONS[Math.floor((Number(taken.slice(5, 7)) % 12) / 3)];
  if (topic === "baby") return BABY_SCENES[ageOn(taken)];
  return topic;
}

/** 저장된 장면을 올릴 때 고르는 자리로 되돌린다. */
export function topicOfScene(scene: string): string {
  if (BABY_SCENES.includes(scene)) return "baby";
  return SEASONS.includes(scene) ? "walks" : scene;
}

/** 그 사진을 볼 수 있는 사진첩 주소 */
export function photoHref(topic: string, id: string): string {
  return `/photos/${topic === "rain" ? "walks" : topic}?photo=${id}`;
}

/** 아기 차돌은 두 살까지다. 그 뒤에 찍은 사진이 섞여 있으면 알려 줄 말, 괜찮으면 빈 글. */
export function topicProblem(topic: string, dates: string[]): string {
  if (topic !== "baby" || dates.every((taken) => ageOn(taken) < BABY_SCENES.length)) return "";
  const { year, month } = chadol.birth;
  return `아기 차돌에는 ${year + BABY_SCENES.length}년 ${month - 1}월까지 찍은 사진만 넣을 수 있어요. 찍은 날이나 주제를 확인해 주세요.`;
}

/** 로그인했다는 표시만 하는 쿠키. 미리 만든 화면이 수정·삭제 버튼을 보일지 정할 때 읽는다. 권한은 서버가 따로 확인한다. */
export const ADMIN_MARK = "nuna-here";

/** 일기에서 빠진 사진을 어떻게 할지: 사진첩에 두기 / 지우기 */
export type UnusedPhotos = "keep" | "delete";
