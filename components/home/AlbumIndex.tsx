import Image from "next/image";
import Link from "next/link";
import { photoShape } from "@/components/ui/Photo";
import type { Photo } from "@/lib/gallery";

export type AlbumTopic = { id: string; title: string; count: number; cover: Photo };

/** 데스크톱 첫 줄에 크게 두는 주제 수. 나머지 다섯은 아랫줄에 조금 작게 놓는다. */
const LARGE = 4;

/**
 * 홈 사진첩의 주제 목록. 아홉 주제라 휴대폰은 세 칸 세 줄, 데스크톱은 큰 사진 넷과 작은 사진 다섯으로 빈칸 없이 채워진다.
 * 순서는 사진 탭과 같다.
 */
export function AlbumIndex({ topics }: { topics: AlbumTopic[] }) {
  return (
    <ul className="grid grid-cols-3 gap-x-2.5 gap-y-5 md:grid-cols-20 md:gap-x-5 md:gap-y-9">
      {topics.map(({ id, title, count, cover }, i) => (
        <li key={id} className={i < LARGE ? "md:col-span-5" : "md:col-span-4"}>
          <Link href={`/photos/${id}`} className="group block text-lg font-semibold leading-snug hover:text-moss">
            <span className={`relative mb-2 block aspect-[3/4] md:mb-3 md:aspect-square ${photoShape}`}>
              <Image
                src={cover.src}
                alt=""
                fill
                sizes={i < LARGE ? "(min-width: 1376px) 310px, (min-width: 860px) 24vw, 33vw" : "(min-width: 1376px) 244px, (min-width: 860px) 19vw, 33vw"}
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
