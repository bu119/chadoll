import Link from "next/link";
import { NavLinks } from "@/components/layout/NavLinks";
import { getNavItems, site } from "@/lib/site";

/** 로고(홈)와 한글 메뉴 한 줄. 사진을 덜 가리게 위에 붙이지 않는다. */
export function Header() {
  return (
    <header className="wrap flex flex-wrap items-center justify-between py-1.5 md:py-3.5">
      <Link
        href="/"
        aria-label={`${site.name} 홈`}
        className="inline-flex min-h-12 items-center font-serif text-[21px] font-medium tracking-[0.1em] md:text-[23px]"
      >
        {site.name}
      </Link>
      <NavLinks items={getNavItems()} />
    </header>
  );
}
