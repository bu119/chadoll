// 올리기 화면과 서버 검사가 같이 쓰는 값. 브라우저에서도 읽으므로 다른 것을 가져오지 않는다.

export const MAX_PHOTOS = 10;

/** 올릴 때 고르는 사진첩 주제. "아기 차돌"은 지난 시간이라 뺀다. lib/gallery.ts 의 주제 id 와 같다. */
export const uploadTopics = [
  { id: "walks", title: "산책" },
  { id: "sea", title: "바다" },
  { id: "cafe", title: "카페" },
  { id: "picnic", title: "소풍" },
  { id: "dressed", title: "멋 낸 날" },
  { id: "snack", title: "간식 사냥꾼" },
  { id: "rest", title: "쉬는 시간" },
  { id: "friends", title: "친구들" },
] as const;

/** 로그인했다는 표시만 하는 쿠키. 미리 만든 화면이 수정·삭제 버튼을 보일지 정할 때 읽는다. 권한은 서버가 따로 확인한다. */
export const ADMIN_MARK = "nuna-here";

/** 일기에서 빠진 사진을 어떻게 할지: 사진첩에 두기 / 지우기 */
export type UnusedPhotos = "keep" | "delete";
