import type { ReactNode } from "react";
import { Kicker } from "@/components/ui/Kicker";

type SectionProps = {
  id: string;
  /** 제목 위 작은 영문 라벨 (메뉴 이름과 같은 단어) */
  kicker?: string;
  title: string;
  /** 제목 아래 설명 한 단락. 오늘 날짜로 바뀌는 숫자가 섞이면 ReactNode 로 넘긴다. */
  description?: ReactNode;
  /**
   * band: honey 띠 바탕(/about "어디서든 매력쟁이"). honey 위 사진은 불러오기 전 바탕이 apricot 이다.
   * finale: 페이지를 마무리하는 장(/about "솜뭉치에서 신사로"). 위 여백을 더 두고, 제목을 한 단계 크게, 설명은 본문(20px, ink)으로 올린다.
   */
  tone?: "default" | "band" | "finale";
  children: ReactNode;
  className?: string;
};

const tones = {
  default: {
    section: "scroll-mt-[var(--anchor-top)] py-16 sm:py-24",
    title: "text-3xl sm:text-4xl",
    description: "mt-3 text-shade",
  },
  band: {
    section: "scroll-mt-[var(--anchor-top)] bg-honey py-16 sm:py-24 [--photo-bg:var(--color-apricot)]",
    title: "text-3xl sm:text-4xl",
    description: "mt-3 text-shade",
  },
  finale: {
    // 바로가기로 올 때는 더 둔 위 여백만큼 건너뛰어, 제목이 다른 장과 같은 높이에서 보이게 한다.
    section:
      "scroll-mt-[calc(var(--anchor-top)-2rem)] pt-24 pb-20 sm:scroll-mt-[calc(var(--anchor-top)-3rem)] sm:pt-36 sm:pb-28",
    title: "text-4xl sm:text-5xl",
    description: "mt-5 text-xl leading-[1.75] text-ink",
  },
} as const;

export function Section({ id, kicker, title, description, tone = "default", children, className = "" }: SectionProps) {
  const style = tones[tone];
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      // 주소 끝 #id 로 올 때 장 맨 위가 위에 붙은 헤더(--anchor-top) 바로 아래에서 시작한다(scroll-mt 는 tones).
      className={`px-5 sm:px-8 ${style.section} ${className}`}
    >
      <div className="mx-auto max-w-6xl">
        {kicker ? <Kicker className="mb-4">{kicker}</Kicker> : null}
        <h2
          id={`${id}-title`}
          className={`break-keep font-bold leading-tight tracking-[-0.02em] text-ink ${style.title}`}
        >
          {title}
        </h2>
        {description ? <p className={`max-w-2xl break-keep ${style.description}`}>{description}</p> : null}
        <div className="mt-10 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}
