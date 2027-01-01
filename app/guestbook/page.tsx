import { addGuestEntryAction, deleteGuestEntryAction, editGuestEntryAction } from "@/app/guestbook/actions";
import { GuestForm } from "@/components/guestbook/GuestForm";
import { GuestList } from "@/components/guestbook/GuestList";
import { PageTitle } from "@/components/ui/PageTitle";
import { Photo } from "@/components/ui/Photo";
import { ToTop } from "@/components/ui/ToTop";
import { getPhoto } from "@/lib/gallery";
import { getGuestEntries, getGuestRights } from "@/lib/guestbook";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "차돌이에게 한마디",
  description: "포메라니안 차돌이에게 하고 싶은 말을 남겨 주세요. 닉네임만 적으면 돼요.",
  path: "/guestbook",
});

export default async function GuestbookPage() {
  const entries = await getGuestEntries();
  // 기다리지 않고 넘긴다. 글은 미리 만들어 두고, 수정·삭제 버튼만 나중에 채운다.
  const rights = getGuestRights();

  return (
    // 휴대폰은 제목 → 사진 → 쓰는 칸 → 글 순서로 쌓고, 데스크톱은 사진 옆에 쓰는 칸과 글을 둔다.
    <div className="wrap md:grid md:grid-cols-12 md:gap-x-6">
      <div className="md:col-span-12">
        <PageTitle title="차돌이에게 한마디">차돌이가 귀 기울여 듣고 있어요.</PageTitle>
      </div>
      <div className="max-md:mb-6 md:col-span-5 lg:col-span-4">
        <Photo
          photo={getPhoto("gallery-71")}
          ratio="1/1"
          sizes="(min-width: 1024px) 33vw, (min-width: 860px) 40vw, 100vw"
          preload
          className="[&_img]:object-[50%_36%]"
        />
      </div>
      <div className="md:col-span-6 md:col-start-7 lg:col-span-7 lg:col-start-6">
        {/* 글 쓰는 칸은 늘 펼쳐 두어, 들어오자마자 바로 쓸 수 있게 한다. */}
        <GuestForm add={addGuestEntryAction} placeholder="차돌아, 오늘 산책은 어땠어?" />
        <section className="mt-12">
          {/* 버튼 아래 글이 이어지는 것만으로 알 수 있어 제목은 화면 읽기 프로그램에만 들려준다. */}
          <h2 id="guests" tabIndex={-1} className="sr-only">
            다녀간 친구들
          </h2>
          <GuestList
            entries={entries}
            rights={rights}
            edit={editGuestEntryAction}
            remove={deleteGuestEntryAction}
            titleId="guests"
            emptyText="아직 남긴 글이 없어요. 첫 번째로 인사해 주세요."
          />
          <ToTop />
        </section>
      </div>
    </div>
  );
}
