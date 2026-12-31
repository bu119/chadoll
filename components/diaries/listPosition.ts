/**
 * 일기 목록에서 보던 자리. 한 편의 "‹ 일기 목록"으로 돌아오면 그 자리로 옮긴다.
 * 브라우저 뒤로가기는 브라우저가 알아서 돌려놓고, 메뉴의 "일기"는 맨 위에서 시작한다.
 */
let saved = 0;
let wanted = false;

/** 목록에서 일기를 누를 때 */
export function rememberListPosition() {
  saved = window.scrollY;
}

/** "‹ 일기 목록"을 누를 때 */
export function requestListPosition() {
  wanted = true;
}

/** 목록이 화면에 나올 때. 돌아갈 자리가 없으면 null */
export function takeListPosition(): number | null {
  const position = wanted && saved > 0 ? saved : null;
  wanted = false;
  return position;
}
