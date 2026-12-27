import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/ui/PageTitle";

export const metadata: Metadata = { title: "페이지를 찾을 수 없어요" };

export default function NotFound() {
  return (
    <section className="wrap">
      <PageTitle title="앗, 차돌이가 이 페이지를 물고 갔나 봐요">찾으시는 페이지가 없어요. 홈에서 다시 차돌이를 만나 보세요.</PageTitle>
      <Link href="/" className="btn">
        홈으로 가기
      </Link>
    </section>
  );
}
