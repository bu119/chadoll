import Link from "next/link";
import { SectionHead } from "@/components/ui/SectionHead";
import { getGuestEntries } from "@/lib/guestbook";

/** 홈 "차돌이에게 한마디": 방명록의 새 글 세 개와 방명록으로 가는 버튼. 사진 없이 글만 두어 홈을 조용히 마무리한다. */
export async function RecentGuests() {
  const entries = (await getGuestEntries()).slice(0, 3);

  return (
    <section className="wrap mt-24 md:mt-44 md:grid md:grid-cols-12 md:gap-x-6">
      <div className="md:col-span-5">
        <SectionHead title="차돌이에게 한마디" />
        <p className="-mt-3 text-shade">차돌이가 귀 기울여 듣고 있어요.</p>
        <Link href="/guestbook" className="btn mt-7 hidden md:inline-flex">
          한마디 남기기
        </Link>
      </div>
      <div className="mt-6 md:col-span-7 md:mt-0">
        {entries.length > 0 ? (
          <ul className="divide-y divide-apricot border-y border-apricot">
            {entries.map(({ id, nickname, message }) => (
              <li key={id} className="py-5 md:py-6">
                <p className="text-base font-semibold text-shade">{nickname}</p>
                <p className="mt-1 line-clamp-3 whitespace-pre-line text-xl leading-relaxed [overflow-wrap:anywhere] md:text-2xl md:leading-relaxed">{message}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xl">아직 남긴 글이 없어요. 첫 번째로 인사해 주세요.</p>
        )}
        <Link href="/guestbook" className="btn mt-7 flex md:hidden">
          한마디 남기기
        </Link>
      </div>
    </section>
  );
}
