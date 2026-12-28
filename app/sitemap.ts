import type { MetadataRoute } from "next";
import { getDiaries } from "@/lib/diary";
import { ageHref, getAgeGroups, getSceneGroups } from "@/lib/gallery";
import { getNavItems, getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const pages = ["/", ...getNavItems().map((item) => item.href)];
  const diaryPages = getDiaries().map((diary) => `/stories/${diary.slug}`);
  const groupPages = getSceneGroups().map((group) => `/moments/${group.id}`);
  // 나이별은 묶음마다 대표 주소 하나만 (3~5살 → /moments/age/3)
  const agePages = ["/moments/age", ...getAgeGroups().map(ageHref)];
  return [...pages, ...diaryPages, ...groupPages, ...agePages].map((path) => ({ url: `${base}${path === "/" ? "" : path}` }));
}
