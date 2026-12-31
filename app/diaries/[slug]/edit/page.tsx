import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DiaryForm } from "@/components/diaries/DiaryForm";
import { LoginForm } from "@/components/diaries/LoginForm";
import { BackLink } from "@/components/ui/BackLink";
import { isAdmin, isLoginReady } from "@/lib/auth";
import { getDiaryDraft } from "@/lib/upload";

// 누나가 일기를 고치는 곳. 로그인하면 일기 한 편 위의 "수정" 버튼으로 들어온다. 검색에는 나오지 않는다.
export const metadata: Metadata = {
  title: "차돌이의 일기 수정",
  robots: { index: false, follow: false },
};

// 주소마다 다른 화면이라 미리 만들지 않고, 들어올 때 만든다.
export const instant = false;

type EditPageProps = PageProps<"/diaries/[slug]/edit">;

async function Desk({ params }: Pick<EditPageProps, "params">) {
  const { slug } = await params;
  if (!(await isAdmin())) return <LoginForm ready={isLoginReady()} slug={slug} />;
  const draft = await getDiaryDraft(slug);
  if (!draft) notFound();
  return (
    <>
      <BackLink href={`/diaries/${slug}`}>일기로 돌아가기</BackLink>
      <DiaryForm draft={draft} />
    </>
  );
}

export default function EditDiaryPage({ params }: EditPageProps) {
  return (
    <div className="wrap">
      <div className="mx-auto max-w-[30rem] pt-2 md:pt-6">
        <Suspense fallback={<p className="text-shade">잠깐만요.</p>}>
          <Desk params={params} />
        </Suspense>
      </div>
    </div>
  );
}
