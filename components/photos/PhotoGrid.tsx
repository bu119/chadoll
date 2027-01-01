import { PhotoButton } from "@/components/photos/PhotoViewer";
import { Count } from "@/components/photos/TopicPreview";
import { SectionHead } from "@/components/ui/SectionHead";
import { isWide, type Photo } from "@/lib/gallery";

type PhotoGridProps = {
  title: string;
  /** 제목 아래 묶음. 하나뿐이면 묶음 이름은 쓰지 않는다. */
  sections: { id: string; title: string; photos: Photo[] }[];
};

/** 주제·나이 하나의 사진 모두. 같은 크기로 줄지어 놓고, 산책처럼 장면이 여럿이면 장면마다 작은 제목을 붙인다. */
export function PhotoGrid({ title, sections }: PhotoGridProps) {
  const count = sections.reduce((sum, section) => sum + section.photos.length, 0);
  return (
    <section className="pt-11 md:pt-14">
      <SectionHead
        title={
          <>
            {title} <Count n={count} />
          </>
        }
      />
      <div className="space-y-11 md:space-y-16">
        {sections.map((section, s) => (
          <div key={section.id} id={section.id} className="scroll-mt-24">
            {sections.length > 1 ? (
              <h3 className="mb-3 text-2xl font-semibold leading-snug tracking-[-0.02em] md:text-[28px]">
                {section.title} <Count n={section.photos.length} />
              </h3>
            ) : null}
            {/* 가로 사진은 두 칸을 쓴다. 휴대폰은 한 줄 전체라 원본 비율 그대로, 데스크톱은 옆 사진과 높이를 맞춘다. */}
            <div className="grid grid-flow-dense grid-cols-2 gap-2 md:grid-cols-4 md:gap-3.5">
              {section.photos.map((photo, i) => (
                <PhotoButton
                  key={photo.id}
                  photo={photo}
                  preload={s === 0 && i < 2}
                  sizes={
                    isWide(photo)
                      ? "(min-width: 1376px) 650px, (min-width: 860px) 50vw, 100vw"
                      : "(min-width: 1376px) 318px, (min-width: 860px) 25vw, 50vw"
                  }
                  className={isWide(photo) ? "col-span-2 aspect-(--ratio) md:aspect-[1.54]" : "aspect-[3/4]"}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
