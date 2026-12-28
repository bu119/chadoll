import Image from "next/image";
import Link from "next/link";
import { photoShape } from "@/components/ui/Photo";
import type { GroupId, Photo } from "@/lib/gallery";

export type AlbumTopic = { id: GroupId; title: string; count: number; cover: Photo };

/**
 * 주제마다 사진을 붙이는 자리. 앨범에 손으로 붙인 것처럼 크기와 높이를 서로 다르게 둔다.
 * 휴대폰은 여섯 칸을 네 줄로, 데스크톱은 열두 칸을 두 줄로 나눈다. 한 줄의 칸 수를 더하면 6(휴대폰), 12(데스크톱)가 되어야 한다.
 */
const places: Record<GroupId, { item: string; photo: string }> = {
  // 휴대폰 1줄 · 데스크톱 1줄
  baby: { item: "col-span-4", photo: "aspect-square md:aspect-[4/5]" },
  walks: { item: "col-span-2 mt-[70px] md:mt-32", photo: "aspect-[3/4]" },
  // 휴대폰 2줄
  sea: { item: "col-span-2 md:col-span-3", photo: "aspect-[3/4] md:aspect-square" },
  cafe: { item: "col-span-4 md:col-span-3 md:mt-14", photo: "aspect-[6/5] md:aspect-[3/4]" },
  // 휴대폰 3줄 · 데스크톱 2줄
  picnic: { item: "col-span-3 md:col-span-2 md:mt-10", photo: "aspect-square md:aspect-[3/4]" },
  dressed: { item: "col-span-3 mt-9 md:mt-0", photo: "aspect-square" },
  // 휴대폰 4줄
  snack: { item: "col-span-2 mt-10 md:mt-14", photo: "aspect-[3/4]" },
  rest: { item: "col-span-2 md:col-span-3", photo: "aspect-[3/4] md:aspect-[4/5]" },
  friends: { item: "col-span-2 mt-10 md:mt-20", photo: "aspect-[3/4]" },
};

/** 홈 사진첩의 주제 목록. 앨범 한 면처럼 사진을 들쭉날쭉 붙이고 아래에 이름을 적는다. 순서는 사진 탭과 같다. */
export function AlbumIndex({ topics }: { topics: AlbumTopic[] }) {
  return (
    <ul className="grid grid-cols-6 items-start gap-x-2.5 gap-y-5 md:grid-cols-12 md:gap-x-5 md:gap-y-12">
      {topics.map(({ id, title, count, cover }) => (
        <li key={id} className={places[id].item}>
          <Link href={`/moments/${id}`} className="group block text-lg font-semibold leading-snug hover:text-moss min-[1100px]:text-[22px]">
            <span className={`relative mb-2 block md:mb-3 ${places[id].photo} ${photoShape}`}>
              <Image
                src={cover.src}
                alt=""
                fill
                sizes="(min-width: 1376px) 420px, (min-width: 860px) 33vw, 66vw"
                className={`${cover.focus === "top" ? "object-cover object-top" : "object-cover"} transition-transform duration-500 ease-soft motion-safe:group-hover:scale-[1.02]`}
              />
            </span>
            {title}
            <span className="ml-1.5 font-serif text-[17px] font-normal text-shade lining-nums min-[1100px]:text-[19px]">
              {count}
              <span className="sr-only">장</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
