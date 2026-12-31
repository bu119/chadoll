import { PhotoButton, PhotoViewer } from "@/components/moments/PhotoViewer";
import { SectionHead } from "@/components/ui/SectionHead";
import { getAgeLabel } from "@/lib/date";
import { getDiariesByPhoto } from "@/lib/diary";
import { getPhotosOfMonth } from "@/lib/gallery";
import { getTodaySnapshot } from "@/lib/today";

/** 홈 "해마다 N월의 차돌이": 이번 달과 같은 달에 찍은 지난 사진. 휴대폰은 옆으로 넘기고, 데스크톱은 마지막(가장 가까운) 사진을 크게 둔다. 누르면 그 자리에서 크게 열린다. */
export async function SameMonth() {
  const { month } = await getTodaySnapshot();
  const photos = await getPhotosOfMonth(month);
  const diaries = await getDiariesByPhoto();

  return (
    <section className="mt-24 md:mt-44">
      <div className="wrap">
        <SectionHead title={`해마다 ${month}월의 차돌이`} />
        <p className="-mt-3 mb-6 text-shade">달이 바뀌면 사진도 바뀌어요.</p>
      </div>
      <PhotoViewer photos={photos.map((photo) => ({ ...photo, set: `${month}월의 차돌이`, diary: diaries.get(photo.id) }))}>
        <ol className="mx-auto flex max-w-[86rem] snap-x scroll-px-5 items-end gap-2.5 overflow-x-auto px-5 pb-2.5 [scrollbar-width:none] md:gap-4 md:overflow-visible md:px-10 md:pb-0">
          {photos.map((photo) => (
            <li
              key={photo.id}
              className="w-[62%] shrink-0 snap-start md:w-auto md:flex-[3] md:shrink md:last:flex-[4.4] md:last:[&_.year]:text-[44px]"
            >
              <p className="mb-2 flex flex-wrap items-baseline gap-x-2">
                <span className="year font-serif text-2xl leading-tight lining-nums md:text-[28px]">
                  {photo.taken.slice(0, 4)}
                </span>
                <span className="text-[18px] text-shade">{getAgeLabel(photo.taken)}</span>
              </p>
              <PhotoButton photo={photo} sizes="(min-width: 860px) 27vw, 62vw" className="aspect-[3/4]" />
            </li>
          ))}
        </ol>
      </PhotoViewer>
    </section>
  );
}
