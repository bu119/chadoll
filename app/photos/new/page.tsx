import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/login/LoginForm";
import { PhotoForm } from "@/components/photos/PhotoForm";
import { isAdmin, isLoginReady } from "@/lib/auth";

// 보호자가 사진만 올리는 곳. 메뉴와 검색에는 나오지 않는다.
export const metadata: Metadata = {
  title: "차돌이의 사진 올리기",
  robots: { index: false, follow: false },
};

async function Desk() {
  if (await isAdmin()) return <PhotoForm />;
  return <LoginForm ready={isLoginReady()} returnTo="/photos/new" />;
}

export default function NewPhotoPage() {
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
