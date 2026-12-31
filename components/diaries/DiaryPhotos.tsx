import Image from "next/image";
import { photoShape } from "@/components/ui/Photo";
import type { Photo } from "@/lib/gallery";

/** 일기 사진 묶음(세 장까지). 석 장이면 첫 사진을 크게, 두 장이면 나란히, 한 장이면 한 장만 둔다. */
export function DiaryPhotos({ photos, preload = false }: { photos: Photo[]; preload?: boolean }) {
  const shown = photos.slice(0, 3);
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
            shown.length === 3 ? (i === 0 ? "row-span-2" : "") : shown.length === 2 ? "aspect-[3/4]" : "aspect-[4/5]"
          }`}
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
