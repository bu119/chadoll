import { DiaryCard } from "@/components/stories/DiaryCard";
import { MoreLink } from "@/components/ui/MoreLink";
import { SectionHead } from "@/components/ui/SectionHead";
import { getDiaries } from "@/lib/diary";

/** 홈 "요즘 차돌이": 가장 새 일기 하나를 크게, 그다음 두 편을 옆에 작게 */
export function RecentDiaries() {
  const [latest, ...others] = getDiaries().slice(0, 3);
  if (!latest) return null;

  return (
    <section className="wrap mt-[104px] md:mt-44">
      <SectionHead title="요즘 차돌이">
        <MoreLink href="/stories">일기 모두 보기</MoreLink>
      </SectionHead>
      <div className="grid gap-11 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-8">
          <DiaryCard diary={latest} wide />
        </div>
        <div className="grid content-between gap-11 md:col-span-3 md:col-start-10 md:gap-9">
          {others.map((diary) => (
            <DiaryCard key={diary.slug} diary={diary} square />
          ))}
        </div>
      </div>
    </section>
  );
}
