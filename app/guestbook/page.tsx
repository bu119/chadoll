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
  // 기다리지 않고 넘긴다. 글은 미리 만들어 두고, 수정·지우기 버튼만 나중에 채운다.
  const rights = getGuestRights();

  return (
    <div className="wrap">
      <PageTitle title="차돌이에게 한마디">차돌이가 귀 기울여 듣고 있어요.</PageTitle>
      <div className="grid gap-16 md:grid-cols-12 md:gap-x-6">
        {/* 식탁에 앉은 차돌이 앞에 편지지를 놓은 모습. 편지지가 사진 아래쪽 식탁을 살짝 덮는다. */}
        <div className="md:col-span-5 lg:col-span-4">
          <Photo
            photo={getPhoto("gallery-101")}
            ratio="1/1"
            sizes="(min-width: 1024px) 33vw, (min-width: 860px) 40vw, 100vw"
            preload
            className="[&_img]:object-[50%_75%]"
          />
          <div className="relative mx-3 -mt-7 rounded-[3px] border border-apricot bg-paper px-5 pb-5 pt-6 md:mx-4 md:px-6 md:pb-6">
            <GuestForm />
          </div>
        </div>
        <div className="md:col-span-6 md:col-start-7 lg:col-span-7 lg:col-start-6">
          <GuestList entries={entries} rights={rights} />
        </div>
      </div>
    </div>
  );
}
