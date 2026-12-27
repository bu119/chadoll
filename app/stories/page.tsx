import { DiaryCard } from "@/components/stories/DiaryCard";
import { DiaryList } from "@/components/stories/DiaryList";
import { PageTitle } from "@/components/ui/PageTitle";
import { getDiaries } from "@/lib/diary";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "차돌이의 일기장",
  description: "간식 사냥꾼 차돌이가 직접 쓰는 하루. 산책, 여행, 친구를 만난 날의 일기예요.",
  path: "/stories",
});

export default function StoriesPage() {
  const byYear = Map.groupBy(getDiaries(), (diary) => diary.date.slice(0, 4));
  const years = [...byYear].map(([year, diaries]) => ({
    year,
    items: diaries.map((diary) => {
      const wide = diary.photos.length > 1;
      return { slug: diary.slug, category: diary.category, wide, card: <DiaryCard diary={diary} wide={wide} /> };
    }),
  }));

  return (
    <div className="wrap">
      <PageTitle title="차돌이의 일기장">간식 사냥꾼 차돌이가 직접 쓰는 하루예요.</PageTitle>
      <DiaryList years={years} />
    </div>
  );
}
