// 좋아요를 서버와 화면이 함께 쓰는 모양
export type LikeKind = "diary" | "photo";

export type Reactions = {
  /** "diary:주소", "photo:이름" 마다의 좋아요 수. 하나도 없으면 빠져 있다. */
  counts: Record<string, number>;
  /** 이 기기에서 누른 좋아요 */
  liked: string[];
  /** 이 기기에서 일기에 남긴 말의 번호 */
  comments: number[];
};
