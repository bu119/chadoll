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
 * 휴대폰은 이름과 서브타이틀을 사진 아래쪽에 얹고, 소개 문장은 사진 아래에 둔다.
 *   사진 높이는 주소창이 보이는 첫 화면(100svh)에서 헤더(60px)와 소개 문장·아래 여백(104px)을 뺀 만큼이라 첫 화면에 긴 사진과 소개 문장만 남는다.
 *   화면이 낮아도 102vw 를 지켜 글자가 얼굴을 덮지 않게 하고, 길어도 140vw 까지만 키워 귀가 잘리지 않게 한다.
 *   폭이 343px 이하면 소개가 세 줄이라 한 줄(29px)을 더 빼고, 펼친 폴드처럼 넓은 화면은 이름을 100px 까지만 키우고 사진을 그만큼 낮춘다.
 *   함께한 날은 128px 띄워 첫 화면 아래에 둔다. 아이폰 사파리는 떠 있는 주소창 뒤로도 화면이 비쳐서, 덜 띄우면 숫자가 주소창에 반쯤 가린다. 혼자 떠 보이지 않게 바로 아래 요즘 차돌이와 가까이 붙인다(RecentDiaries).
 *   svh 를 모르는 옛 브라우저에서는 aspect 비율이 높이를 대신한다.
 *   사진은 칸보다 조금 크게(122%) 넣어 얼굴을 키운다. 눈도 같은 칸에 있어 자리가 맞는다.
 *   소개는 18px, 함께한 날 숫자는 48px 로 크기도 분명히 다르게 한다.
 * 데스크톱은 왼쪽 사진 옆에서 글이 위아래 끝을 맞춘다.
 * 겨울에는 사진에 눈을 얹는다(WinterSnow). 사진도 눈도 위쪽부터 보이게 잘라 자리가 맞는다.
 */
export async function Hero() {
  const { age, daysTogether } = await getTodaySnapshot();

  return (
    <section
      aria-label="표지"
      className="md:wrap md:grid md:grid-cols-[minmax(0,46fr)_minmax(0,54fr)] md:gap-14"
    >
      <div className="relative aspect-[1/1.18] w-full h-[max(min(102vw,64vw_+_172px),min(100svh_-_164px,140vw))] max-[343px]:h-[max(102vw,min(100svh_-_193px,140vw))] md:aspect-auto overflow-hidden bg-honey md:h-[min(780px,62vw)] md:rounded-[3px]">
        <div className="absolute inset-x-0 -top-[4vw] h-[122%] md:top-0 md:h-full">
          <Image
            src={heroPhoto.src}
            alt={heroPhoto.alt}
            fill
            preload
            sizes="(min-width: 1376px) 620px, (min-width: 860px) 46vw, 130vw"
            className="object-cover object-top"
          />
          <WinterSnow />
        </div>
        {/* 휴대폰: 밝은 가슴 털 위에서도 글자가 읽히게 턱 아래만 어둡게 한다. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[calc(min(19.2vw,100px)_+_120px)] bg-gradient-to-t from-ink/85 via-ink/60 via-60% to-transparent md:hidden"
        />
      </div>

      <div className="relative px-5 pt-4 md:flex md:flex-col md:p-0">
        {/* 휴대폰은 이 칸 바로 위, 곧 사진 아래쪽에 얹힌다. 데스크톱은 묶음이 없는 것처럼 글 칸에 그대로 놓인다. */}
        <div className="absolute inset-x-0 bottom-full px-5 pb-4 text-paper md:contents md:text-ink">
          <h1 className="font-serif text-[min(19.2vw,100px)] font-normal leading-none tracking-[0.01em] md:-ml-[0.05em] md:pt-[0.03em] md:text-[min(10.1vw,144px)] md:font-light md:leading-[0.8]">
            {site.name}
          </h1>
          <p className="mt-1 font-serif text-[21px] italic md:mt-6 md:text-[27px] md:text-shade">{site.subtitle}</p>
        </div>
        <p className="max-w-[17em] text-lg leading-relaxed md:mt-auto md:text-[26px]">
          간식과 산책을 사랑하는 <AgeText serverAge={age} />살 {chadol.breedName}, {chadol.fullName}이에요. 동네에서는 신사로
          통해요.
        </p>
        <Link href="/about#timeline" className="mt-32 block max-w-[460px] md:mt-8">
          <span className="font-serif text-[48px] font-light leading-none lining-nums md:text-[76px] md:leading-tight">
            <DaysText serverDays={daysTogether} />
          </span>{" "}
          일째 함께하는 중
          <LeashLine />
        </Link>
      </div>
    </section>
  );
}
