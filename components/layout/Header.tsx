import Link from "next/link";
import { HeaderShell } from "@/components/layout/HeaderShell";
import { NavLinks } from "@/components/layout/NavLinks";
import { Wordmark } from "@/components/ui/Wordmark";
import { getNavItems } from "@/lib/site";

export function Header() {
  const items = getNavItems();

  return (
    // 휴대폰: 로고 한 줄, 메뉴 한 줄 (메뉴 글자를 줄이지 않으려고 두 줄로 둔다. 화면을 덜 가리게 고정하지 않는다.)
    // 데스크톱: 한 줄, 위에 고정. 로고와 메뉴는 헤더 위아래 끝까지 눌린다(before 로 투명하게 넓힘).
    // 홈 맨 위에서는 투명하게 시작한다(HeaderShell).
    <HeaderShell>
      <div className="mx-auto flex max-w-6xl flex-col px-4 sm:px-8 md:h-16 md:flex-row md:items-center md:justify-between md:gap-3">
        <Link href="/" aria-label="CHADOLL 처음 화면" className="flex min-h-14 shrink-0 items-center text-ink md:relative md:before:absolute md:before:inset-x-0 md:before:-inset-y-1">
          <Wordmark className="text-2xl sm:text-[1.7rem]" />
        </Link>
        {/* 갈 곳이 홈 하나뿐일 때는 메뉴를 보여주지 않는다. */}
        {items.length > 1 ? <NavLinks items={items} /> : null}
      </div>
    </HeaderShell>
  );
}
