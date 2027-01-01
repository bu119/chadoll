import { MoreLink } from "@/components/ui/MoreLink";
import { Photo } from "@/components/ui/Photo";
import { Phrases } from "@/components/ui/Phrases";
import { SectionHead } from "@/components/ui/SectionHead";
import { friends } from "@/content/friends";
import { getPhoto } from "@/lib/gallery";

/** 소개 안의 작은 친구 코너. 친구가 늘면 따로 페이지를 연다(로드맵 4단계). */
export function Friends() {
  return (
    <section className="wrap mt-24 md:mt-44">
      <SectionHead title="차돌이의 친구들">
        <MoreLink href="/photos/friends">친구들 사진 보기</MoreLink>
      </SectionHead>
      <ul className="grid gap-5 md:mt-10 md:grid-cols-4 md:gap-6">
        {friends.map((friend) => (
          <li key={friend.name} className="max-md:grid max-md:grid-cols-[2fr_3fr] max-md:items-center max-md:gap-4">
            <Photo photo={getPhoto(friend.photo)} ratio="1/1" sizes="(min-width: 860px) 24vw, 40vw" />
            <div>
              <h3 className="text-[22px] font-semibold leading-snug tracking-[-0.02em] md:mt-3 md:text-[25px]">
                {friend.name}
                <span className="ml-2 text-[17px] font-normal tracking-normal text-shade">
                  <span className="font-serif lining-nums">{friend.birthYear}</span>년생
                </span>
              </h3>
              <p className="mt-1">
                <Phrases phrases={friend.text} />
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
