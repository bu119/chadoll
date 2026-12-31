// 검색엔진용 구조화 데이터(schema.org). 화면은 여기서 만든 값을 JsonLd 에 넘기기만 한다.
import type { Diary } from "@/lib/diary";
import { chadol, getSiteUrl, site } from "@/lib/site";

/** 홈: 검색 결과에 보일 사이트 이름 */
export function getWebSiteData() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    alternateName: [chadol.name, chadol.fullName],
    url: getSiteUrl(),
    description: site.description,
    inLanguage: "ko-KR",
  };
}

/** 일기 한 편. 날짜는 찍은 달까지만 알아서 발행일로 적지 않는다. */
export function getDiaryData(diary: Diary) {
  const base = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: diary.title,
    description: diary.body.join(" "),
    url: `${base}/stories/${diary.slug}`,
    image: diary.photos.map((photo) => new URL(photo.src, base).href),
    temporalCoverage: diary.date,
    inLanguage: "ko-KR",
    isPartOf: { "@type": "WebSite", name: site.name, url: base },
  };
}
