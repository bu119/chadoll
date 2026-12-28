import Link from "next/link";
import { PhotoButton } from "@/components/moments/PhotoViewer";
import { SectionHead } from "@/components/ui/SectionHead";
import type { GroupLayout, SceneGroup } from "@/lib/gallery";

/** 데스크톱 놓는 방식. 휴대폰은 두 칸이고 lead 의 첫 사진만 한 줄을 다 쓴다. */
const layouts: Record<GroupLayout, { grid: string; first: string }> = {
  "lead-left": {
    grid: "md:grid-cols-[2fr_1fr_1fr]",
    first: "max-md:col-span-2 md:row-span-2 md:aspect-auto",
  },
  "lead-right": {
    grid: "md:grid-cols-[1fr_1fr_2fr]",
    first: "max-md:col-span-2 md:col-start-3 md:row-span-2 md:row-start-1 md:aspect-auto",
  },
  row: { grid: "md:grid-cols-4", first: "" },
};

/** 전체 보기의 주제 하나: 대표 사진 몇 장과 "N장 모두 보기". 사진을 누르면 그 주제 사진을 모두 넘겨 본다. */
export function TopicPreview({ group, first = false }: { group: SceneGroup; first?: boolean }) {
  const { grid, first: lead } = layouts[group.layout];
  return (
    <section aria-labelledby={group.id} className={first ? "pt-11 md:pt-14" : "pt-16 md:pt-24"}>
      <SectionHead
        id={group.id}
        title={
          <>
            {group.title} <Count n={group.photos.length} />
          </>
        }
      >
        {group.photos.length > group.preview.length ? (
          <Link
            href={`/moments/${group.id}`}
            aria-label={`${group.title} 사진 ${group.photos.length}장 모두 보기`}
            className="inline-flex min-h-12 items-center font-semibold underline-moss hover:underline-offset-4"
          >
            {group.photos.length}장 모두 보기
          </Link>
        ) : null}
      </SectionHead>
      <div className={`grid grid-cols-2 gap-2 md:gap-3.5 ${grid}`}>
        {group.preview.map((photo, i) => (
          <PhotoButton
            key={photo.id}
            photo={photo}
            // 첫 주제의 큰 사진은 첫 화면에 보인다.
            preload={first && i === 0}
            sizes={
              i === 0 && lead ? "(min-width: 1376px) 640px, (min-width: 860px) 50vw, 100vw" : "(min-width: 1376px) 318px, (min-width: 860px) 25vw, 50vw"
            }
            className={`aspect-[3/4] ${i === 0 ? lead : ""}`}
          />
        ))}
      </div>
    </section>
  );
}

/** 제목 옆 사진 수 */
export function Count({ n }: { n: number }) {
  return (
    <span className="ml-0.5 font-serif text-[0.62em] font-normal tracking-normal text-shade lining-nums">
      {n}
      <span className="sr-only">장</span>
    </span>
  );
}
