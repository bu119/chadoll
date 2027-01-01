import { AlbumIndex } from "@/components/home/AlbumIndex";
import { Hero } from "@/components/home/Hero";
import { RecentDiaries } from "@/components/home/RecentDiaries";
import { RecentGuests } from "@/components/home/RecentGuests";
import { SameSeason } from "@/components/home/SameSeason";
import { JsonLd } from "@/components/ui/JsonLd";
import { MoreLink } from "@/components/ui/MoreLink";
import { SectionHead } from "@/components/ui/SectionHead";
import { ToTop } from "@/components/ui/ToTop";
import { getSceneGroups } from "@/lib/gallery";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { getWebSiteData } from "@/lib/structured-data";

export const metadata = pageMetadata({ description: site.description, path: "/" });

/** 홈은 차돌이의 "지금"이다: 표지, 요즘 일기, 이맘때 사진, 사진첩 입구, 방명록 새 글. 누구인지는 소개 페이지에서 이야기한다. */
export default async function HomePage() {
  return (
    <>
      <JsonLd data={getWebSiteData()} />
      <Hero />
      <RecentDiaries />
      <SameSeason />
      <section className="wrap mt-24 md:mt-44">
        <SectionHead title="차돌이의 순간들">
          <MoreLink href="/photos">사진 모두 보기</MoreLink>
        </SectionHead>
        <AlbumIndex
          topics={(await getSceneGroups()).map(({ id, title, photos, cover }) => ({ id, title, count: photos.length, cover }))}
        />
      </section>
      <RecentGuests />
      <ToTop />
    </>
  );
}
