import { GuestForm } from "@/components/guestbook/GuestForm";
import { GuestList } from "@/components/guestbook/GuestList";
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
      {/* 고개를 갸웃한 차돌이가 듣고 있는 자리. 휴대폰은 제목 아래에 작은 사진과 글을 나란히 둔다. */}
      <div className="grid grid-cols-[6.5rem_1fr] items-center gap-x-4 pb-8 pt-9 md:grid-cols-[11rem_1fr] md:gap-x-8 md:pb-14 md:pt-14">
        <h1 className="text-[clamp(2.375rem,4.6vw,4rem)] font-bold leading-tight tracking-[-0.03em] max-md:col-span-2 max-md:mb-5 md:col-start-2 md:self-end">
          차돌이에게 한마디
        </h1>
        <Photo
          photo={getPhoto("gallery-101")}
          ratio="1/1"
          sizes="(min-width: 860px) 176px, 104px"
          preload
          className="md:col-start-1 md:row-span-2 md:row-start-1"
        />
        <p className="text-[19px] text-shade md:col-start-2 md:mt-2.5 md:self-start md:text-xl">
          다녀간 이야기를 남겨 주세요. 차돌이가 귀 기울여 들을게요.
        </p>
      </div>
      <div className="grid gap-14 md:grid-cols-12 md:gap-x-6">
        <div className="md:col-span-5">
          <GuestForm />
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <GuestList entries={entries} rights={rights} />
        </div>
      </div>
    </div>
  );
}
