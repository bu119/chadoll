import Image from "next/image";
import Link from "next/link";
import { AgeText } from "@/components/home/AgeText";
import { DaysText } from "@/components/home/DaysText";
import { LuckyPouches, NewYearGreeting } from "@/components/home/NewYearGreeting";
import { WalkScene } from "@/components/home/WalkScene";
import { WalkWhenSeen } from "@/components/home/WalkWhenSeen";
import { WinterSnow } from "@/components/home/WinterSnow";
import { LeashLine } from "@/components/ui/LeashLine";
import { heroPhoto } from "@/lib/gallery";
import { chadol, site } from "@/lib/site";
import { getTodaySnapshot } from "@/lib/today";

/**
 * 표지. 사진, 이름, 누구인지 한 문장, 함께한 날. 함께한 날은 소개의 자라 온 모습으로 이어진다.
 * 휴대폰은 이름을 사진 아래쪽에 얹고, 소개 문장은 사진 아래에 둔다.
 *   사진 높이는 주소창이 보이는 첫 화면(100svh)에서 헤더(60px)와 소개 문장·함께한 날과 산책 그림(202px)을 뺀 만큼이라 리드줄까지 한 화면에 들어온다. 산책 그림(WalkScene)은 숫자 옆에서 걷고, 화면이 낮아 가려지면 내려서 보일 때 걷기 시작한다(WalkWhenSeen).
 *   화면이 낮아도 102vw 를 지켜 글자가 얼굴을 덮지 않게 하고, 길어도 140vw 까지만 키워 귀가 잘리지 않게 한다.
 *   폭이 343px 이하면 소개가 세 줄이라 한 줄(27px)을 더 빼고, 이름은 양쪽 여백이 20px 로 같아지게 폭을 채운다(글자 폭이 글꼴 크기의 4.49배). 펼친 폴드처럼 넓은 화면은 100px 까지만 키우고 사진을 그만큼 낮춘다.
 *   svh 를 모르는 옛 브라우저에서는 aspect 비율이 높이를 대신한다.
 *   사진은 칸보다 조금 크게(120%) 넣어 얼굴을 키우되, 귀 옆과 턱 아래에 숨 쉴 자리를 남긴다. 눈도 같은 칸에 있어 자리가 맞는다.
 *   소개(18~20px)와 함께한 날 숫자(42px)는 두 배쯤 차이를 두어 섞여 보이지 않게 한다.
 * 데스크톱은 왼쪽 사진 옆에 이름, 소개 문장, 함께한 날을 한데 모아 사진 가운데 높이에 둔다. 1200px 부터는 이름과 소개를 사진 위에, 함께한 날을 아래에 맞추고 사이에서 누나들과 차돌이가 걷는다(WalkScene).
 * 새해 첫날 하루는 소개 위에 새해 인사를 크게 한 줄 두고(NewYearGreeting), 눈 대신 복주머니가 내려 하나가 머리에 앉고(LuckyPouches), 걸어온 셋이 세배한다. 휴대폰은 인사가 들어갈 만큼(52px) 사진을 낮춘다.
 * 겨울에는 사진에 눈을 얹는다(WinterSnow). 사진도 눈도 위쪽부터 보이게 잘라 자리가 맞는다.
 */
export async function Hero() {
  const { age, daysTogether, newYearsDay } = await getTodaySnapshot();

  return (
    <section
      aria-label="표지"
      className="pb-4 md:wrap md:grid md:pb-0 md:grid-cols-[minmax(0,46fr)_minmax(0,54fr)] md:gap-14"
    >
      <div className="relative aspect-[1/1.18] w-full h-[max(min(102vw,64vw_+_172px),min(100svh_-_262px,140vw))] new-year:max-md:h-[max(min(102vw,64vw_+_172px),min(100svh_-_314px,140vw))] max-[343px]:h-[max(102vw,min(100svh_-_289px,140vw))] md:aspect-auto overflow-hidden bg-honey md:h-[min(780px,62vw)] md:rounded-[3px]">
        <div className="absolute inset-x-0 -top-[4vw] h-[120%] md:top-0 md:h-full">
          <Image
            src={heroPhoto.src}
            alt={heroPhoto.alt}
            fill
            preload
            sizes="(min-width: 1376px) 620px, (min-width: 860px) 46vw, 130vw"
            className="object-cover object-top"
          />
          <WinterSnow />
          <LuckyPouches serverShow={newYearsDay} />
        </div>
        {/* 휴대폰: 밝은 가슴 털 위에서도 글자가 읽히게 턱 아래만 어둡게 한다. 털빛이 비치도록 이름 대비 3:1을 넉넉히 넘는 선까지만 어둡게 둔다. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[calc(min((100vw_-_40px)/4.49,100px)_+_80px)] bg-gradient-to-t from-ink/72 via-ink/50 via-60% to-transparent md:hidden"
        />
      </div>

      <div className="relative px-5 pt-3.5 md:flex md:flex-col md:justify-center md:p-0 min-[75rem]:justify-start">
        {/* 휴대폰은 이 칸 바로 위, 곧 사진 아래쪽에 얹힌다. 데스크톱은 묶음이 없는 것처럼 글 칸에 그대로 놓인다. */}
        <div className="absolute inset-x-0 bottom-full px-5 pb-4 text-paper md:contents md:text-ink">
          <h1 className="font-serif text-[min((100vw_-_40px)/4.49,100px)] font-normal leading-none tracking-[0.01em] md:-ml-[0.05em] md:-mt-[0.042em] min-[75rem]:-mt-[0.026em] md:text-[min(10.1vw,144px)] md:font-light md:leading-[0.8]">
            {site.name}
          </h1>
        </div>
        <NewYearGreeting
          serverShow={newYearsDay}
          className="text-[min((100vw_-_40px)/8.7,64px)] font-bold leading-tight md:mt-11 md:text-[min(4.9vw,68px)]"
        />
        <p className="max-w-[17em] text-[clamp(18px,4.98vw,20px)] leading-normal md:leading-normal md:mt-12 new-year:mt-1 new-year:md:mt-6 md:text-[clamp(22px,2.6vw,38px)]">
          간식과 산책을 사랑하는 <AgeText serverAge={age} />살 {chadol.breedName}, {chadol.fullName}이에요. 동네에서는 신사로
          통해요.
        </p>
        {/* 리드줄이 누나들과 차돌이가 걷는 길이 된다. 휴대폰은 숫자 옆에서 옅게 걸어 나오고, 넓은 데스크톱은 글과 숫자 사이에서 걷는다. */}
        <Link
          href="/about#timeline"
          className="press mt-3 grid max-w-[460px] grid-cols-[auto_1fr] items-end md:mt-14 md:flex md:flex-col md:items-stretch min-[75rem]:mt-auto min-[75rem]:max-w-none"
        >
          <span className="whitespace-nowrap pb-0.5 md:pb-0 min-[75rem]:order-last min-[75rem]:mt-1 min-[75rem]:-mb-[7px]">
            {/* 휴대폰은 "함께한 지 / 4,544일째" 두 줄로 쌓는다. "일째"는 숫자에서 떼지 않는다. */}
            <span className="-mb-1 block text-shade md:hidden">함께한 지</span>
            <span className="font-serif text-[42px] font-light leading-none lining-nums md:text-[76px] md:leading-tight">
              <DaysText serverDays={daysTogether} />
            </span>{" "}
            <span className="md:text-[clamp(22px,2vw,28px)]">
              일째<span className="max-md:hidden"> 함께하는 중</span>
            </span>
          </span>
          <WalkWhenSeen className="-mb-[9px] mr-1 overflow-hidden [--walk-from:-100%] [--walk-width:min(40vw,220px)] max-md:[mask-image:linear-gradient(to_right,transparent,#000_calc(100%_-_var(--walk-width)))] md:hidden min-[75rem]:mr-3 min-[75rem]:block min-[75rem]:self-end min-[75rem]:overflow-visible min-[75rem]:[--walk-from:-58%] min-[75rem]:[--walk-width:min(29vw,410px)]">
            <WalkScene className="ml-auto w-(--walk-width)" />
          </WalkWhenSeen>
          <LeashLine className="col-span-2 shrink-0" />
        </Link>
      </div>
    </section>
  );
}
