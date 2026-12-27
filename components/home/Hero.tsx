import Image from "next/image";
import Link from "next/link";
import { AgeText } from "@/components/home/AgeText";
import { DaysText } from "@/components/home/DaysText";
import { WinterSnow } from "@/components/home/WinterSnow";
import { LeashLine } from "@/components/ui/LeashLine";
import { heroPhoto } from "@/lib/gallery";
import { chadol, site } from "@/lib/site";
import { getTodaySnapshot } from "@/lib/today";

/**
 * 표지. 사진, 이름, 누구인지 한 문장, 함께한 날. 함께한 날은 소개의 자라 온 모습으로 이어진다.
 * 휴대폰은 화면 폭을 다 쓰는 사진 아래에 글, 데스크톱은 왼쪽 사진 옆에서 글이 위아래 끝을 맞춘다.
 * 겨울에는 사진에 눈을 얹는다(WinterSnow). 사진도 눈도 위쪽부터 보이게 잘라 자리가 맞는다.
 */
export async function Hero() {
  const { age, daysTogether } = await getTodaySnapshot();

  return (
    <section
      aria-label="표지"
      className="md:wrap md:grid md:grid-cols-[minmax(0,46fr)_minmax(0,54fr)] md:gap-14"
    >
      <div className="relative aspect-[1/1.08] overflow-hidden bg-honey md:aspect-auto md:h-[min(780px,62vw)] md:rounded-[3px]">
        <Image
          src={heroPhoto.src}
          alt={heroPhoto.alt}
          fill
          preload
          sizes="(min-width: 1376px) 620px, (min-width: 860px) 46vw, 100vw"
          className="object-cover object-top"
        />
        <WinterSnow />
      </div>

      <div className="px-5 pt-4 md:flex md:flex-col md:p-0">
        <h1 className="font-serif text-[19.2vw] font-light leading-none tracking-[0.01em] md:-ml-[0.05em] md:pt-[0.03em] md:text-[min(10.1vw,144px)] md:leading-[0.8]">
          {site.name}
        </h1>
        <p className="mt-1 font-serif text-[21px] italic text-shade md:mt-6 md:text-[27px]">{site.subtitle}</p>
        <p className="mt-4 max-w-[17em] text-[21px] leading-relaxed md:mt-auto md:text-[26px]">
          간식과 산책을 사랑하는 <AgeText serverAge={age} />살 {chadol.breedName}, {chadol.fullName}이에요. 동네에서는 신사로
          통해요.
        </p>
        <Link href="/about#timeline" className="mt-6 block max-w-[460px] md:mt-8">
          <span className="font-serif text-[46px] font-light leading-tight lining-nums md:text-[76px]">
            <DaysText serverDays={daysTogether} />
          </span>{" "}
          일째 함께하는 중
          <LeashLine />
        </Link>
      </div>
    </section>
  );
}
