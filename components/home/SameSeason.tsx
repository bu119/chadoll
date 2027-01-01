import type { CSSProperties } from "react";
import { PhotoButton, PhotoViewer } from "@/components/photos/PhotoViewer";
import { SectionHead } from "@/components/ui/SectionHead";
import { getAgeLabel } from "@/lib/date";
import { getDiariesByPhoto } from "@/lib/diary";
import { getPhotosAroundMonth } from "@/lib/gallery";
import { getTodaySnapshot } from "@/lib/today";

const TITLE = "해마다 이맘때 차돌이";

/** 홈 "해마다 이맘때 차돌이": 이맘때 찍은 사진을 한 해에 한 장씩, 아기 때부터. 좁은 화면은 옆으로 넘기고,
 * 넓은 화면은 한 줄에 모두 놓되 해가 갈수록 조금씩 커진다. 누르면 그 자리에서 크게 열린다. */
export async function SameSeason() {
  const { month } = await getTodaySnapshot();
  const photos = await getPhotosAroundMonth(month);
  const diaries = await getDiariesByPhoto();

  return (
    <section className="mt-24 md:mt-44">
      <div className="wrap">
        <SectionHead title={TITLE} />
        <p className="-mt-3 mb-6 text-shade">한 해에 한 장씩, 이렇게 자랐어요.</p>
      </div>
      <PhotoViewer photos={photos.map((photo) => ({ ...photo, set: TITLE, diary: diaries.get(photo.id) }))}>
        <ol className="mx-auto flex max-w-[86rem] snap-x scroll-px-5 items-end gap-2.5 overflow-x-auto px-5 pb-2.5 max-md:[scrollbar-width:none] md:scroll-px-10 md:gap-4 md:px-10 min-[75rem]:gap-3 min-[75rem]:overflow-visible min-[75rem]:pb-0">
          {photos.map((photo, i) => (
            <li
              key={photo.id}
              style={{ "--grow": 1 + i / Math.max(photos.length - 1, 1) } as CSSProperties}
              className="w-[44%] shrink-0 snap-start md:w-[24%] min-[75rem]:w-0 min-[75rem]:shrink min-[75rem]:grow-(--grow)"
            >
              <p className="mb-2 flex flex-wrap items-baseline gap-x-2">
                <span className="font-serif text-2xl leading-tight lining-nums md:text-[28px]">{photo.taken.slice(0, 4)}</span>
                <span className="text-[18px] text-shade">{getAgeLabel(photo.taken)}</span>
              </p>
              <PhotoButton photo={photo} sizes="(min-width: 1200px) 200px, (min-width: 860px) 24vw, 44vw" className="aspect-[3/4]" />
            </li>
          ))}
        </ol>
      </PhotoViewer>
    </section>
  );
}
