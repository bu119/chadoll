import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { logoutAction } from "@/app/login/actions";
import { Inbox } from "@/components/login/Inbox";
import { LoginForm } from "@/components/login/LoginForm";
import { isAdmin, isLoginReady } from "@/lib/auth";
import { getInbox } from "@/lib/inbox";

// 보호자가 로그인하고 로그아웃하는 곳. 메뉴와 검색에는 나오지 않는다.
export const metadata: Metadata = {
  title: "보호자 로그인",
  robots: { index: false, follow: false },
};

async function Door() {
  if (!(await isAdmin())) return <LoginForm ready={isLoginReady()} />;
  // 목록을 읽지 못해도 일기 쓰기와 로그아웃은 할 수 있게 한다.
  const entries = await getInbox().catch((error: unknown) => {
    console.error(error);
    return null;
  });
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-[2.375rem] font-bold leading-tight tracking-[-0.03em]">보호자 페이지</h1>
        {/* 목록의 링크와 헷갈리지 않게 제목 옆에 따로 둔다. */}
        <form action={logoutAction} className="shrink-0">
          <button type="submit" className="btn-small">
            로그아웃
          </button>
        </form>
      </div>
      <p className="mt-2.5 text-shade">오늘은 차돌이의 어떤 하루를 남길까요?</p>
      <div className="mt-7 grid gap-3">
        <Link href="/diaries/new" className="btn">
          일기 쓰기
        </Link>
        <Link href="/guestbook" className="btn-line">
          방명록 보기
        </Link>
      </div>
      <Inbox entries={entries} />
    </>
  );
}

export default function LoginPage() {
  return (
    <div className="wrap">
      <div className="mx-auto max-w-[30rem] pt-9 md:pt-14">
        <Suspense fallback={<p className="text-shade">잠깐만요.</p>}>
          <Door />
        </Suspense>
      </div>
    </div>
  );
}
