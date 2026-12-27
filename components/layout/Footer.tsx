import Link from "next/link";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { getNavItems, site } from "@/lib/site";
import { getTodaySnapshot } from "@/lib/today";

/** 모든 페이지의 조용한 마무리: 이름, 메뉴, SNS, 저작권, 맨 위로. 작별 인사 사진은 소개 페이지 끝(Farewell)에만 있다. */
export async function Footer() {
  const { year } = await getTodaySnapshot();

  return (
    <footer className="wrap mt-28 md:mt-44">
      <div className="grid gap-3.5 border-t border-apricot pt-7 md:grid-cols-[1fr_auto_auto] md:items-start md:gap-x-20 md:pt-11">
        <Link
          href="/"
          aria-label={`${site.name} 홈`}
          className="inline-flex min-h-12 items-center justify-self-start font-serif text-[34px] leading-tight tracking-[0.04em] md:text-[46px]"
        >
          {site.name}
        </Link>
        <nav aria-label="아래 메뉴">
          <ul className="flex gap-3 md:gap-5">
            {getNavItems().map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-12 min-w-12 items-center font-semibold hover:underline-moss">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-shade md:flex md:min-h-12 md:items-center">유튜브와 인스타그램에서도 차돌이를 만나요.</p>
          <SocialLinks />
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between gap-5 pb-9 text-base text-shade md:mt-14">
        <p>
          <span className="block font-serif lining-nums md:mr-4 md:inline">
            © {year} {site.name}
          </span>
          사진은 허락 없이 가져가지 말아 주세요
        </p>
        {/* 주소 끝이 #top 이면 브라우저가 화면 맨 위로 올린다. */}
        <a href="#top" className="inline-flex min-h-12 shrink-0 items-center gap-1.5 font-semibold text-ink hover:text-moss">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-[18px]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 19V5M6 11l6-6 6 6" />
          </svg>
          맨 위로
        </a>
      </div>
    </footer>
  );
}
