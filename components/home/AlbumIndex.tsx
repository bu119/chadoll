import Image from "next/image";
import Link from "next/link";
import { photoShape } from "@/components/ui/Photo";
import type { Photo } from "@/lib/gallery";

export type AlbumTopic = { id: string; title: string; count: number; cover: Photo };

/**
 * 홈 사진첩의 주제 목록. 첫 주제만 네 칸을 합쳐 크게 두고 나머지 여덟은 같은 크기로 줄을 맞춘다.
 * 아홉 주제라 휴대폰(세 칸 네 줄)과 데스크톱(여섯 칸 두 줄) 모두 빈칸 없이 채워진다. 순서는 사진 탭과 같다.
 */
export function AlbumIndex({ topics }: { topics: AlbumTopic[] }) {
  return (
    <ul className="grid grid-cols-3 gap-x-2.5 gap-y-5 md:grid-cols-6 md:gap-x-5 md:gap-y-9">
      {topics.map(({ id, title, count, cover }, i) => (
        <li key={id} className={i === 0 ? "col-span-2 row-span-2" : ""}>
          <Link href={`/moments/${id}`} className="group flex h-full flex-col text-lg font-semibold leading-snug hover:text-moss">
            {/* 큰 사진은 옆 두 줄의 높이를 그대로 채워 위아래 선과 이름 줄이 맞는다. */}
            <span className={`relative mb-2 block md:mb-3 ${i === 0 ? "flex-1" : "aspect-square md:aspect-[4/5]"} ${photoShape}`}>
              <Image
                src={cover.src}
                alt=""
                fill
                sizes={i === 0 ? "(min-width: 1376px) 420px, (min-width: 860px) 33vw, 66vw" : "(min-width: 1376px) 200px, (min-width: 860px) 16vw, 33vw"}
                className={`${cover.focus === "top" ? "object-cover object-top" : "object-cover"} transition-transform duration-500 ease-soft motion-safe:group-hover:scale-[1.02]`}
              />
            </span>
            <span>
              {title}
              <span className="ml-1.5 font-serif text-[17px] font-normal text-shade lining-nums">
                {count}
                <span className="sr-only">장</span>
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
