import type { Metadata } from "next";
import { site } from "@/lib/site";

/** 사이트 기본 공유 사진(표지 사진에서 자른 것) */
const defaultImage = {
  src: site.ogImage,
  alt: "복슬복슬한 털을 뽐내며 정면을 보고 활짝 웃는 포메라니안 차돌이",
};

/**
 * 페이지 메타데이터. openGraph 는 부모 값을 통째로 덮어쓰기 때문에
 * 페이지마다 공유 이미지까지 함께 넣어 준다. image 를 주면(사진첩 주제·나이 페이지) 그 사진을, 없으면 기본 사진을 쓴다.
 * 공유 사진은 모두 1200×630 이다.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = defaultImage,
}: {
  /** 없으면 사이트 기본 제목을 쓴다. */
  title?: string;
  description: string;
  path: string;
  /** 공유 미리보기 사진(1200×630). */
  image?: { src: string; alt: string };
}): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : site.title;
  return {
    title: title ?? { absolute: site.title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
      images: [{ url: image.src, width: 1200, height: 630, alt: image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: image.src, alt: image.alt }],
    },
  };
}
