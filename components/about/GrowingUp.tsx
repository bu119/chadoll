"use client";

import Image from "next/image";
import { useState } from "react";
import { LeashLine } from "@/components/ui/LeashLine";
import { MoreLink } from "@/components/ui/MoreLink";
import { photoShape } from "@/components/ui/Photo";
import type { Photo } from "@/lib/gallery";

/** 자라 온 모습 한 장: 사진, 찍은 해, 그때 나이, 메모, 그 나이 사진첩 */
export type GrowthFrame = { photo: Photo; year: number; age: string; note: string; href: string };

type StepButtonProps = { label: string; direction: "back" | "forward"; disabled: boolean; onClick: () => void };

/** 한 장씩 넘기는 버튼. 손잡이보다 눈에 띄지 않게 꺾쇠만 두고, 누르는 자리는 48px 로 넓힌다. 끝에서도 초점을 잃지 않게 disabled 대신 aria-disabled 를 쓴다. */
function StepButton({ label, direction, disabled, onClick }: StepButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-disabled={disabled}
      onClick={disabled ? undefined : onClick}
      className="press inline-flex size-12 items-center justify-center rounded-full text-shade hover:text-ink aria-disabled:cursor-default aria-disabled:text-apricot"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={direction === "back" ? "M14.5 5.5 8 12l6.5 6.5" : "M9.5 5.5 16 12l-6.5 6.5"} />
      </svg>
    </button>
  );
}

/**
 * "솜뭉치에서 신사로". 리드줄 위의 손잡이를 밀면 생후 3개월부터 지금까지 사진과 나이가 함께 바뀐다.
 * 처음에는 아기 때(첫 장)라서 오른쪽으로 밀수록 자란다. 손잡이는 range 입력이라 키보드 화살표로도 움직이고,
 * 밀기 어려운 분은 양옆 버튼으로 한 장씩 넘긴다.
 */
export function GrowingUp({ frames }: { frames: GrowthFrame[] }) {
  const lastIndex = frames.length - 1;
  const [index, setIndex] = useState(0);
  const frame = frames[index];
  if (!frame) return null;

  return (
    <div className="grid md:mt-10 md:grid-cols-2 md:gap-x-14">
      {/* 휴대폰은 사진 → 해 · 나이 → 손잡이 순서라 구역 제목과 나이가 붙지 않고, 사진과 손잡이가 한 화면에 들어온다. 손잡이 아래에는 설명을 두지 않는다. 메모는 자리가 넉넉한 데스크톱에만 둔다. */}
      <div className="max-md:order-2 max-md:mt-4 md:col-start-2 md:row-start-1 md:self-end">
        <div className="flex items-baseline gap-x-2.5 md:block">
          <p className="font-serif text-[36px] font-light leading-none lining-nums tabular-nums md:text-[150px]">{frame.year}</p>
          <p className="text-2xl font-bold leading-tight tracking-[-0.03em] md:text-[52px]">{frame.age}</p>
        </div>
        <p className="max-md:hidden">{frame.note}</p>
      </div>
      <div className={`relative aspect-[3/4] max-md:order-1 max-md:-mx-5 max-md:rounded-none md:col-start-1 md:row-span-2 md:row-start-1 ${photoShape}`}>
        {frames.map((item, i) => (
          <Image
            key={item.photo.id}
            src={item.photo.src}
            alt={i === index ? item.photo.alt : ""}
            aria-hidden={i === index ? undefined : true}
            fill
            sizes="(min-width: 1376px) 620px, (min-width: 860px) 46vw, 100vw"
            className={`object-cover ${item.photo.focus === "top" ? "object-top" : ""} ${i === index ? "" : "opacity-0"}`}
          />
        ))}
      </div>
      <div className="max-md:order-3 max-md:mt-1 md:col-start-2 md:row-start-2 md:mt-12">
        <div className="-mx-3 grid grid-cols-[auto_1fr_auto] items-center gap-x-1 md:mr-0">
          <StepButton label="더 어릴 때" direction="back" disabled={index === 0} onClick={() => setIndex(index - 1)} />
          <div className="relative h-14">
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
          <StepButton
            label="더 자란 뒤"
            direction="forward"
            disabled={index === lastIndex}
            onClick={() => setIndex(index + 1)}
          />
        </div>
        <MoreLink href={frame.href} className="mt-2 md:mt-3.5">
          이 무렵 사진 보기
        </MoreLink>
      </div>
    </div>
  );
}
