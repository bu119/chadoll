import type { MetadataRoute } from "next";
import { getDiaries } from "@/lib/diary";
import { ageHref, getAgeGroups, getSceneGroups, heroPhoto, type Photo } from "@/lib/gallery";
import { getNavItems, getSiteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  // 사진이 주인공인 사이트라 페이지마다 그 페이지의 사진도 알려 준다(이미지 검색).
  const entry = (path: string, photos: Photo[] = []) => ({
    url: `${base}${path}`,
    ...(photos.length > 0 ? { images: photos.map((photo) => new URL(photo.src, base).href) } : {}),
  });

  return [
    entry("", [heroPhoto]),
    ...getNavItems().map((item) => entry(item.href)),
    ...(await getDiaries()).map((diary) => entry(`/stories/${diary.slug}`, diary.photos)),
    ...(await getSceneGroups()).map((group) => entry(`/moments/${group.id}`, group.photos)),
    entry("/moments/age"),
    // 나이별은 묶음마다 대표 주소 하나만 (3~5살 → /moments/age/3)
    ...(await getAgeGroups()).map((group) => entry(ageHref(group), group.photos)),
  ];
}
