import type { Metadata } from "next";
import { Suspense } from "react";
import { DiaryForm } from "@/components/diaries/DiaryForm";
import { LoginForm } from "@/components/login/LoginForm";
import { isAdmin, isLoginReady } from "@/lib/auth";

// 보호자가 일기를 쓰는 곳. 메뉴와 검색에는 나오지 않는다.
export const metadata: Metadata = {
  title: "차돌이의 일기 쓰기",
  robots: { index: false, follow: false },
};

async function Desk() {
  if (await isAdmin()) return <DiaryForm />;
  return <LoginForm ready={isLoginReady()} returnTo="/diaries/new" />;
}

export default function NewDiaryPage() {
  return (
    <div className="wrap">
      <div className="mx-auto max-w-[30rem] pt-9 md:pt-14">
        <Suspense fallback={<p className="text-shade">잠깐만요.</p>}>
          <Desk />
        </Suspense>
      </div>
    </div>
  );
}
