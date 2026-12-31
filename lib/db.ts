import { neon } from "@neondatabase/serverless";

/** 저장소(Neon) 연결. 주소는 Vercel이 DATABASE_URL 로 넣어 준다. 아직 연결하지 않았으면 null. */
export function getDb() {
  const url = process.env.DATABASE_URL;
  // Next가 요청 결과를 따로 남겨 두면 다음 배포에 옛 글이 나온다. 캐시는 lib/ 함수의 "use cache" 한 곳에서만 한다.
  return url ? neon(url, { fetchOptions: { cache: "no-store" } }) : null;
}
