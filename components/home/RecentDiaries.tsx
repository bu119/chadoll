import { DiaryCard } from "@/components/diaries/DiaryCard";
import { DiaryRow } from "@/components/diaries/DiaryRow";
import { MoreLink } from "@/components/ui/MoreLink";
import { SectionHead } from "@/components/ui/SectionHead";
import { getDiaries } from "@/lib/diary";

/** 홈 "요즘 차돌이": 가장 새 일기 하나를 크게, 그다음 세 편은 글 옆에 작은 사진을 둔 한 줄로. 데스크톱은 옆에, 휴대폰은 아래에 놓는다. */
export async function RecentDiaries() {
  const [latest, ...others] = (await getDiaries()).slice(0, 4);
  if (!latest) return null;

  return (
    <section className="wrap mt-24 md:mt-44">
      <SectionHead title="요즘 차돌이">
        <MoreLink href="/diaries">일기 모두 보기</MoreLink>
      </SectionHead>
      <div className="grid gap-8 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-8">
          <DiaryCard diary={latest} />
        </div>
        <div className="border-b border-apricot md:col-span-4 md:ml-6 md:self-start">
          {others.map((diary) => (
            <DiaryRow key={diary.slug} diary={diary} home />
          ))}
        </div>
      </div>
    </section>
  );
}
