import Image from "next/image";
import { photoShape } from "@/components/ui/Photo";
import { isWide, type Photo } from "@/lib/gallery";

/** 일기 사진 묶음(세 장까지). 석 장이면 첫 사진을 크게, 두 장이면 나란히, 한 장이면 한 장만 둔다. 가로 사진이 있으면 자르지 않고 그 한 장만 크게 둔다. */
export function DiaryPhotos({ photos, preload = false }: { photos: Photo[]; preload?: boolean }) {
  const first = photos.slice(0, 3);
  const wide = first.find(isWide);
  const shown = wide ? [wide] : first;
  const grid = {
    1: "",
    2: "grid-cols-2",
    3: "aspect-[1.12] grid-cols-[2fr_1fr] grid-rows-2 md:aspect-[1.45] md:grid-cols-[1.9fr_1fr]",
  }[shown.length];

  return (
    <span className={`grid gap-2 ${grid}`}>
      {shown.map((photo, i) => (
        <span
          key={photo.id}
          className={`relative block ${photoShape} ${
            shown.length === 3 ? (i === 0 ? "row-span-2" : "") : shown.length === 2 ? "aspect-[3/4]" : wide ? "" : "aspect-[4/5]"
          }`}
          style={wide ? { aspectRatio: wide.width / wide.height } : undefined}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            preload={preload && i === 0}
            sizes={
              shown.length === 1
                ? "(min-width: 860px) 60vw, 100vw"
                : shown.length === 3 && i === 0
                  ? "(min-width: 860px) 45vw, 66vw"
                  : "(min-width: 860px) 30vw, 50vw"
            }
            className={`object-cover transition-opacity duration-200 group-hover:opacity-90 ${
              photo.focus === "top" ? "object-top" : ""
            }`}
          />
        </span>
      ))}
    </span>
  );
}
