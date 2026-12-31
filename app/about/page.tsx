import Link from "next/link";
import { Friends } from "@/components/about/Friends";
import { GrowingUp } from "@/components/about/GrowingUp";
import { Profile } from "@/components/about/Profile";
import { Traits } from "@/components/about/Traits";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";
import { ToTop } from "@/components/ui/ToTop";
import { getTakenDate } from "@/lib/date";
import { ageHref, farewellPhoto, getAgeGroups, getGrowthPhotos } from "@/lib/gallery";
import { pageMetadata } from "@/lib/metadata";
import { chadol } from "@/lib/site";

export const metadata = pageMetadata({
  title: "차돌이는요",
  description: `${chadol.personality} 갈색 포메라니안 김차돌을 소개해요.`,
  path: "/about",
});

export default async function AboutPage() {
  const groups = await getAgeGroups();
  const frames = (await getGrowthPhotos()).map((photo) => {
    const { year, age, months } = getTakenDate(photo.taken);
    const group = groups.find((item) => item.ages.includes(age));
    return {
      photo,
      year,
      age: age === 0 ? `생후 ${months}개월` : `${age}살`,
      note: photo.note,
      href: group ? ageHref(group) : "/moments/age",
    };
  });

  return (
    <>
      <Profile />
      <Traits />
      <section id="timeline" className="wrap mt-24 scroll-mt-6 md:mt-44">
        <SectionHead title="솜뭉치에서 신사로" />
        <p className="-mt-2 text-shade">아기 때부터 지금까지, 한 장씩 넘겨 보세요.</p>
        <GrowingUp frames={frames} />
      </section>
      <Friends />
      {/* 소개를 다 읽은 분께 드리는 작별 인사와 다음에 볼 곳. 다른 페이지에는 두지 않는다. */}
      <section className="wrap mt-24 grid gap-6 md:mt-44 md:grid-cols-[7fr_5fr] md:items-end md:gap-14">
        <Photo photo={farewellPhoto} ratio="wide" sizes="(min-width: 860px) 56vw, 100vw" />
        <div>
          <h2 className="text-[clamp(1.875rem,3.1vw,2.75rem)] font-bold leading-tight tracking-[-0.03em]">
            차돌이 보러
            <br />또 놀러 오세요
          </h2>
          <div className="mt-6 flex flex-wrap gap-2.5 md:mt-8">
            <Link href="/stories" className="btn max-md:flex-1 max-md:px-2.5">
              일기 읽기
            </Link>
            <Link href="/moments" className="btn-line max-md:flex-1 max-md:px-2.5">
              사진 보기
            </Link>
          </div>
        </div>
      </section>
      <ToTop />
    </>
  );
}
