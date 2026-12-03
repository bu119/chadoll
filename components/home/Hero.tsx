import Image from "next/image";
import { WinterSnow } from "@/components/home/WinterSnow";
import { heroPhoto } from "@/lib/gallery";
import { site } from "@/lib/site";

/**
 * 표지. 헤더 아래 첫 화면을 꽉 채운다(--header-h 는 globals.css).
 * 휴대폰·태블릿: 사진으로 꽉 채우고, 아래쪽에 CHADOLL·서브타이틀을 얹는다(글자를 읽기 쉽게 아래쪽만 그라데이션).
 * 데스크톱(lg): 왼쪽에 화면 높이만 한 3:4 사진(차돌이 전신), 오른쪽에 큰 CHADOLL·서브타이틀. 둘을 한 묶음으로 가운데에 놓는다.
 *   가로로 긴 표지 사진이 생기면 데스크톱도 꽉 채우는 방식으로 바꾼다.
 * 맨 아래 "SCROLL"은 다음 섹션(인트로)으로 내려가는 링크다.
 * 처음 열 때 한 번: CHADOLL → 서브타이틀 → SCROLL 이 130ms 간격으로 올라오며 나타나고, SCROLL 의 가는 선은 왼쪽부터 그려진다
 *   (globals.css 의 hero-in·hero-line, CSS 만 쓰므로 자바스크립트 없이도 보인다). 겨울 눈은 따로 움직인다.
 */
export function Hero() {
  return (
    <section
      aria-label="표지"
      className="relative h-[calc(100svh_-_var(--header-h))] min-h-[32rem] lg:grid lg:min-h-[36rem] lg:grid-cols-[auto_auto] lg:content-center lg:justify-center lg:gap-x-16 lg:px-8 lg:py-8"
    >
      {/* 사진 칸: 휴대폰은 화면 전체, 데스크톱은 표지 높이(위아래 여백 4rem 뺀 만큼)의 3:4. 겨울에는 눈을 얹는다(WinterSnow). */}
      <div className="absolute inset-0 overflow-hidden bg-honey lg:relative lg:inset-auto lg:aspect-[3/4] lg:h-[calc(max(100svh_-_var(--header-h),36rem)_-_4rem)] lg:rounded-[3px]">
        <Image
          src={heroPhoto.src}
          alt={heroPhoto.alt}
          fill
          preload
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover"
        />
        <WinterSnow />
        {/* 휴대폰·태블릿: 아래쪽 글자가 사진 위에서도 읽히게 아래만 어둡게 */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent lg:hidden"
        />
      </div>

      <div className="absolute inset-x-0 bottom-0 px-5 pb-4 text-paper sm:px-8 lg:static lg:flex lg:flex-col lg:px-0 lg:pb-0 lg:text-ink">
        <div className="lg:my-auto">
          <p className="hero-in font-serif text-[clamp(3rem,14vw,5rem)] font-normal uppercase leading-none tracking-[0.16em] lg:text-[clamp(5rem,7.5vw,7.5rem)] lg:tracking-[0.14em]">
            {site.name}
          </p>
          <p className="hero-in mt-3 font-serif text-2xl italic [--hero-delay:130ms] lg:mt-5 lg:text-3xl lg:text-shade">{site.subtitle}</p>
        </div>

        <a
          href="#hello"
          aria-label="아래로 내려가 차돌이 소개 보기"
          className="hero-in mt-6 inline-flex min-h-12 items-center gap-4 font-serif [--hero-delay:260ms] text-sm uppercase tracking-[0.3em] lg:mt-0 lg:text-shade"
        >
          <span aria-hidden="true" className="hero-line h-px w-12 bg-current [--hero-delay:390ms]" />
          Scroll
        </a>
      </div>
    </section>
  );
}
