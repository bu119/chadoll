import { DiaryLead } from "@/components/stories/DiaryLead";
import { DiaryList } from "@/components/stories/DiaryList";
import { DiaryRow } from "@/components/stories/DiaryRow";
import { PageTitle } from "@/components/ui/PageTitle";
import { getDiaries } from "@/lib/diary";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "차돌이의 일기장",
  description: "간식 사냥꾼 차돌이가 직접 쓰는 하루. 산책, 여행, 친구를 만난 날의 일기예요.",
  path: "/stories",
});

export default async function StoriesPage() {
  const items = (await getDiaries()).map((diary) => ({
    slug: diary.slug,
    year: diary.date.slice(0, 4),
    category: diary.category,
    lead: <DiaryLead diary={diary} />,
    row: <DiaryRow diary={diary} />,
  }));

  return (
    <div className="wrap">
      <PageTitle title="차돌이의 일기장">간식 사냥꾼 차돌이가 직접 쓰는 하루예요.</PageTitle>
      <DiaryList items={items} />
    </div>
  );
}
