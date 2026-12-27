"use client";

import Image from "next/image";
import { useState } from "react";
import { LeashLine } from "@/components/ui/LeashLine";
import { MoreLink } from "@/components/ui/MoreLink";
import { photoShape } from "@/components/ui/Photo";
import type { Photo } from "@/lib/gallery";

/** 자라 온 모습 한 장: 사진, 찍은 해, 그때 나이, 메모, 그 나이 사진첩 */
export type GrowthFrame = { photo: Photo; year: number; age: string; note: string; href: string };

/**
 * "솜뭉치에서 신사로". 리드줄 위의 손잡이를 밀면 생후 3개월부터 지금까지 사진과 나이가 함께 바뀐다.
 * 처음에는 지금(마지막 장)이다. 손잡이는 range 입력이라 키보드 화살표로도 움직인다.
 */
export function GrowingUp({ frames }: { frames: GrowthFrame[] }) {
  const lastIndex = frames.length - 1;
  const [index, setIndex] = useState(lastIndex);
  const frame = frames[index];
  const first = frames[0];
  const last = frames[lastIndex];
  if (!frame || !first || !last) return null;

  return (
    <div className="mt-7 grid gap-5 md:grid-cols-[5fr_6fr] md:items-center md:gap-[72px]">
      <div className={`relative aspect-[3/4] ${photoShape}`}>
        {frames.map((item, i) => (
          <Image
            key={item.photo.id}
            src={item.photo.src}
            alt={i === index ? item.photo.alt : ""}
            aria-hidden={i === index ? undefined : true}
            fill
            sizes="(min-width: 1376px) 555px, (min-width: 860px) 42vw, 100vw"
            className={`object-cover ${item.photo.focus === "top" ? "object-top" : ""} ${i === index ? "" : "opacity-0"}`}
          />
        ))}
      </div>
      <div>
        <p className="font-serif text-[72px] font-light leading-none lining-nums tabular-nums md:text-[150px]">{frame.year}</p>
        <p className="text-[38px] font-bold leading-tight tracking-[-0.03em] md:text-[52px]">{frame.age}</p>
        <p>{frame.note}</p>
        <div className="relative mt-5 h-14 md:mt-14">
          <LeashLine className="absolute top-[19px]" />
          <input
            type="range"
            min={0}
            max={lastIndex}
            value={index}
            onChange={(event) => setIndex(Number(event.target.value))}
            aria-label="차돌이 나이"
            aria-valuetext={`${frame.year}년, ${frame.age}`}
            className="leash-range absolute inset-0 h-14 w-full"
          />
        </div>
        <div aria-hidden="true" className="flex justify-between font-serif text-lg text-shade lining-nums">
          <span>{first.year}</span>
          <span>{last.year}</span>
        </div>
        <MoreLink href={frame.href} className="mt-3.5">
          이 무렵 사진 보기
        </MoreLink>
      </div>
    </div>
  );
}
