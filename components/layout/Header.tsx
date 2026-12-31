import Link from "next/link";
import { NavLinks } from "@/components/layout/NavLinks";
import { getNavItems, site } from "@/lib/site";

/**
 * 로고(홈)와 한글 메뉴 한 줄. 사진을 덜 가리게 위에 붙이지 않는다.
 * 데스크톱은 로고와 메뉴를 before 로 투명하게 넓혀 헤더 위아래 끝까지 눌린다(md:py-3.5 만큼).
 * relative z-10 은 홈 표지의 큰 이름이 글자 상자로 메뉴를 덮어 누르지 못하게 하는 것을 막는다.
 */
export function Header() {
  return (
    <header className="wrap relative z-10 flex flex-wrap items-center justify-between py-1.5 md:py-3.5">
      <Link
        href="/"
        aria-label={`${site.name} 홈`}
        className="relative inline-flex min-h-12 items-center font-serif text-[21px] font-medium tracking-[0.1em] md:text-[23px] md:before:absolute md:before:inset-x-0 md:before:-inset-y-3.5"
      >
        {site.name}
      </Link>
      <NavLinks items={getNavItems()} />
    </header>
  );
}
