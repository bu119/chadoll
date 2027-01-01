import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LoginForm } from "@/components/login/LoginForm";
import { PhotoEditForm } from "@/components/photos/PhotoEditForm";
import { BackLink } from "@/components/ui/BackLink";
import { isAdmin, isLoginReady } from "@/lib/auth";
import { getEditablePhoto } from "@/lib/photo-upload";

// 보호자가 올린 사진을 고치는 곳. 사진 크게 보기의 "사진 수정"으로 들어온다. 검색에는 나오지 않는다.
export const metadata: Metadata = {
  title: "차돌이의 사진 수정",
  robots: { index: false, follow: false },
};

// 주소마다 다른 화면이라 미리 만들지 않고, 들어올 때 만든다.
export const instant = false;

type EditPageProps = PageProps<"/photos/edit/[id]">;

async function Desk({ params }: Pick<EditPageProps, "params">) {
  const { id } = await params;
  if (!(await isAdmin())) return <LoginForm ready={isLoginReady()} returnTo={`/photos/edit/${id}`} />;
  const photo = await getEditablePhoto(id);
  if (!photo) notFound();
  return (
    <>
      <BackLink href={`/photos/${photo.topic}?photo=${id}`}>사진으로 돌아가기</BackLink>
      <PhotoEditForm key={`${photo.topic}-${photo.taken}`} photo={photo} />
    </>
  );
}

export default function EditPhotoPage({ params }: EditPageProps) {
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
