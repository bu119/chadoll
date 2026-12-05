import Link from "next/link";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Photo } from "@/components/ui/Photo";
import { Wordmark } from "@/components/ui/Wordmark";
import { farewellPhoto } from "@/lib/gallery";
import { getTodaySnapshot } from "@/lib/today";
import { getNavItems, site } from "@/lib/site";

/**
 * 모든 페이지의 마무리 장면: 사진 → 인사 → 정보.
 * 아래 메뉴는 휴대폰에서만 보인다(휴대폰 헤더는 고정되지 않아 긴 페이지 끝에서 메뉴가 안 보이므로). 데스크톱은 헤더가 늘 위에 있다.
 * 큰 사진(조는 차돌이)과 "또 놀러 오세요" 인사를 먼저 두고, 얇은 선 아래에 이름·메뉴·저작권을 차분하게 모은다.
 * 사진은 얼굴이 화면을 채워서 글자를 위에 얹지 않는다.
 * 푸터는 본문보다 조용해야 하므로 사진은 크지 않게 둔다.
 * 휴대폰: 사진(여백 안) 아래 인사. 데스크톱: 사진(6칸) 옆에 인사를 두고, 인사의 아랫줄을 사진 아랫줄에 맞춘다.
 */
export async function Footer() {
  const { year } = await getTodaySnapshot();
  const items = getNavItems();

  return (
    <footer className="bg-honey px-5 pt-12 pb-10 sm:px-8 sm:pt-20 sm:pb-12 [--photo-bg:var(--color-apricot)]">
      <div className="mx-auto max-w-6xl">
        <div className="md:grid md:grid-cols-12 md:items-end md:gap-8">
          <Photo
            photo={farewellPhoto}
            ratio="wide"
            sizes="(min-width: 1152px) 560px, (min-width: 768px) 50vw, 100vw"
            className="md:col-span-6"
          />
          <div className="mt-6 md:col-span-5 md:col-start-8 md:mt-0">
            <p className="break-keep text-3xl font-bold leading-snug tracking-[-0.02em] text-ink sm:text-4xl">
              차돌이 보러
              <br />
              또 놀러 오세요
            </p>
            <SocialLinks className="mt-5" />
          </div>
        </div>

        <div className="mt-10 border-t border-apricot pt-8 md:mt-16 md:flex md:items-start md:justify-between md:gap-10 md:pt-10">
          <div>
            <Wordmark className="text-3xl text-ink" />
            <p className="mt-2 font-serif text-lg italic text-shade">{site.subtitle}</p>
          </div>
          {items.length > 1 ? (
            <nav aria-label="아래 메뉴" className="mt-4 md:hidden">
              <ul className="flex flex-wrap gap-x-4">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-12 items-center gap-1.5 font-serif text-base font-semibold tracking-[0.1em] text-ink hover:underline hover:underline-offset-[6px]"
                    >
                      {item.label}
                      <span className="font-sans text-sm font-normal tracking-normal text-shade">{item.hint}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
          <div className="mt-4 break-keep text-base text-shade md:mt-1 md:text-right">
            <p>차돌이 사진은 허락 없이 가져가지 말아 주세요.</p>
            <p className="mt-1 font-serif lining-nums">
              © {year} {site.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
