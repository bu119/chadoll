import { GuestForm } from "@/components/guestbook/GuestForm";
import { GuestList } from "@/components/guestbook/GuestList";
import { PageTitle } from "@/components/ui/PageTitle";
import { Photo } from "@/components/ui/Photo";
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
    // 휴대폰은 사진을 작게 제목 옆에 두어 쓰는 칸과 친구들 글이 빨리 보이게 한다.
    // 데스크톱은 사진을 크게 두고, 그 옆에 쓰는 칸과 글을 둔다.
    <div className="wrap grid grid-cols-[1fr_7.5rem] gap-x-4 md:grid-cols-12 md:gap-x-6">
      <div className="md:col-span-12">
        <PageTitle title="차돌이에게 한마디">차돌이가 귀 기울여 듣고 있어요.</PageTitle>
      </div>
      <div className="max-md:mb-7 max-md:self-end md:col-span-5 lg:col-span-4">
        <Photo
          photo={getPhoto("gallery-101")}
          ratio="1/1"
          sizes="(min-width: 1024px) 33vw, (min-width: 860px) 40vw, 120px"
          preload
          className="[&_img]:object-[50%_75%]"
        />
      </div>
      <div className="col-span-2 md:col-span-6 md:col-start-7 lg:col-span-7 lg:col-start-6">
        <GuestForm />
        <div className="mt-12">
          <GuestList entries={entries} rights={rights} />
        </div>
      </div>
    </div>
  );
}
