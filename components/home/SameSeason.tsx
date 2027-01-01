import { PhotoButton, PhotoViewer } from "@/components/photos/PhotoViewer";
import { SectionHead } from "@/components/ui/SectionHead";
import { getAgeLabel } from "@/lib/date";
import { getDiariesByPhoto } from "@/lib/diary";
import { getPhotosAroundMonth } from "@/lib/gallery";
import { getTodaySnapshot } from "@/lib/today";

const TITLE = "이맘때 차돌이";

/** 홈 "이맘때 차돌이": 이맘때 찍은 사진을 한 해에 한 장씩, 아기 때부터. 좁은 화면은 옆으로 넘기고,
 * 넓은 화면은 한 줄에 모두 놓는다.
 * 사진은 모두 같은 크기이고 얼굴도 비슷한 크기로 맞춘다. 누르면 원래 사진이 그 자리에서 크게 열린다. */
export async function SameSeason() {
  const { month } = await getTodaySnapshot();
  const photos = await getPhotosAroundMonth(month);
  const diaries = await getDiariesByPhoto();

  return (
    <section className="mt-24 md:mt-44">
      {/* 오른쪽에 더 보기 링크가 없어 같은 간격도 넓어 보인다. 눈에 비슷하게 보이도록 다른 구역보다 조금 좁게 둔다. */}
      <div className="wrap pb-1">
        <SectionHead title={TITLE} />
      </div>
      <PhotoViewer photos={photos.map((photo) => ({ ...photo, set: TITLE, diary: diaries.get(photo.id) }))}>
        <ol className="mx-auto flex max-w-[86rem] snap-x scroll-px-5 gap-2.5 overflow-x-auto px-5 pb-2.5 max-md:[scrollbar-width:none] md:scroll-px-10 md:gap-4 md:px-10 min-[75rem]:gap-3 min-[75rem]:overflow-visible min-[75rem]:pb-0">
          {photos.map((photo) => (
            <li
              key={photo.id}
              className="w-[44%] shrink-0 snap-start md:w-[24%] min-[75rem]:w-0 min-[75rem]:flex-1"
            >
              <PhotoButton photo={photo} crop={photo.crop} sizes="(min-width: 1200px) 260px, (min-width: 860px) 36vw, 66vw" className="aspect-[3/4]" />
              {/* 좁은 칸에서도 한 줄에 들어오게 아기 때는 "생후"를 뺀다. */}
              <p className="mt-2 flex items-baseline gap-x-1.5 whitespace-nowrap">
                <span className="font-serif text-[22px] leading-tight lining-nums">{photo.taken.slice(0, 4)}</span>
                <span className="text-[18px] text-shade">{getAgeLabel(photo.taken).replace("생후 ", "")}</span>
              </p>
            </li>
          ))}
        </ol>
      </PhotoViewer>
    </section>
  );
}
