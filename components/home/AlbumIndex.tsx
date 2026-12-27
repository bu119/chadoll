"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { photoShape } from "@/components/ui/Photo";
import type { Photo } from "@/lib/gallery";

export type AlbumTopic = { id: string; title: string; count: number; cover: Photo };

/**
 * 홈 사진첩의 주제 목록. 휴대폰은 주제마다 사진과 이름을 보여준다.
 * 데스크톱은 큰 글자 목록이고, 마우스를 올리거나 초점이 간 주제의 사진이 왼쪽 큰 칸에 나온다.
 */
export function AlbumIndex({ topics }: { topics: AlbumTopic[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="md:grid md:grid-cols-[5fr_7fr] md:items-center md:gap-[72px]">
      <div aria-hidden="true" className={`relative hidden aspect-[4/5] md:block ${photoShape}`}>
        {topics.map(({ id, cover }, i) => (
          <Image
            key={id}
            src={cover.src}
            alt=""
            fill
            sizes="(min-width: 1376px) 510px, 40vw"
            className={`object-cover ${i === active ? "" : "opacity-0"}`}
          />
        ))}
      </div>
      <ul className="grid grid-cols-2 gap-x-2.5 gap-y-5 md:block">
        {topics.map(({ id, title, count, cover }, i) => (
          <li key={id} className="max-md:first:col-span-2">
            <Link
              href={`/moments/${id}`}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="block text-xl font-semibold leading-normal hover:text-moss md:flex md:items-baseline md:border-b md:border-apricot md:text-[clamp(1.75rem,2.7vw,2.5rem)] md:leading-[1.65] md:tracking-[-0.03em]"
            >
              <span className={`relative mb-2 block md:hidden ${photoShape} ${i === 0 ? "aspect-[3/2]" : "aspect-square"}`}>
                <Image src={cover.src} alt="" fill sizes={i === 0 ? "100vw" : "50vw"} className="object-cover" />
              </span>
              {title}
              <span className="ml-1.5 font-serif text-[17px] font-normal text-shade lining-nums md:ml-auto md:text-[21px]">
                {count}
                <span className="sr-only">장</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
