import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DeleteDiary } from "@/components/diaries/DeleteDiary";
import { DiaryForm } from "@/components/diaries/DiaryForm";
import { LoginForm } from "@/components/login/LoginForm";
import { BackLink } from "@/components/ui/BackLink";
import { isAdmin, isLoginReady } from "@/lib/auth";
import { getMonthLabel } from "@/lib/date";
import { getDiaryDraft } from "@/lib/upload";

// 보호자가 일기를 고치는 곳. 로그인하면 일기 한 편 위의 "수정" 버튼으로 들어온다. 검색에는 나오지 않는다.
export const metadata: Metadata = {
  title: "차돌이의 일기 수정",
  robots: { index: false, follow: false },
};

// 주소마다 다른 화면이라 미리 만들지 않고, 들어올 때 만든다.
export const instant = false;

type EditPageProps = PageProps<"/diaries/[slug]/edit">;

async function Desk({ params }: Pick<EditPageProps, "params">) {
  const { slug } = await params;
  if (!(await isAdmin())) return <LoginForm ready={isLoginReady()} returnTo={`/diaries/${slug}/edit`} />;
  const draft = await getDiaryDraft(slug);
  if (!draft) notFound();
  return (
    <>
      <BackLink href={`/diaries/${slug}`}>일기로 돌아가기</BackLink>
      {/* Next 는 떠난 화면의 상태를 남겨 둔다. 저장한 뒤 다시 들어오면 저장된 글로 새로 시작한다. */}
      <DiaryForm key={draft.updatedAt} draft={draft} />
      <DeleteDiary
        slug={slug}
        title={draft.title}
        date={draft.taken ? getMonthLabel(draft.taken.slice(0, 7)) : ""}
        cover={draft.photos[0].src}
        photoCount={draft.photos.length}
        canDeletePhotos={!draft.textOnly}
      />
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
