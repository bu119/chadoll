import Image from "next/image";
import Link from "next/link";
import { photoShape } from "@/components/ui/Photo";
import type { GroupId, Photo } from "@/lib/gallery";

export type AlbumTopic = { id: GroupId; title: string; count: number; cover: Photo };

/** 홈에 보이는 대표 주제. 나머지는 "사진 모두 보기"로 이어진다. */
const HOME_TOPICS: GroupId[] = ["walks", "sea", "cafe", "friends"];

/** 홈 사진첩 입구. 대표 주제 넷을 같은 크기로 크게 놓는다. 휴대폰은 두 칸 두 줄, 데스크톱은 한 줄이다. */
export function AlbumIndex({ topics }: { topics: AlbumTopic[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-4 md:gap-x-5">
      {topics.filter(({ id }) => HOME_TOPICS.includes(id)).map(({ id, title, count, cover }) => (
        <li key={id}>
          <Link href={`/photos/${id}`} className="group block text-xl font-semibold leading-snug hover:text-moss">
            <span className={`relative mb-2.5 block aspect-[4/5] md:mb-3 ${photoShape}`}>
              <Image
                src={cover.src}
                alt=""
                fill
                sizes="(min-width: 1376px) 310px, (min-width: 860px) 24vw, 50vw"
                className={`${cover.focus === "top" ? "object-cover object-top" : "object-cover"} transition-transform duration-500 ease-soft motion-safe:group-hover:scale-[1.02]`}
              />
            </span>
            <span>
              {title}
              <span className="ml-1.5 font-serif text-[18px] font-normal text-shade lining-nums">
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
