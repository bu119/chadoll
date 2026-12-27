import { MoreLink } from "@/components/ui/MoreLink";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";
import { friends } from "@/content/friends";
import { getPhoto, getSceneGroup } from "@/lib/gallery";

/** 소개 안의 작은 친구 코너. 친구가 늘면 따로 페이지를 연다(로드맵 4단계). */
export function Friends() {
  const count = getSceneGroup("friends")?.photos.length ?? 0;
  return (
    <section className="wrap mt-28 md:mt-44">
      <SectionHead title="차돌이의 친구들">
        <MoreLink href="/moments/friends">{`친구들 사진 ${count}장 보기`}</MoreLink>
      </SectionHead>
      <ul className="grid gap-8 md:grid-cols-3 md:gap-6">
        {friends.map((friend) => (
          <li key={friend.name}>
            <Photo photo={getPhoto(friend.photo)} ratio="1/1" sizes="(min-width: 860px) 32vw, 100vw" />
            <h3 className="mt-3 text-[22px] font-semibold leading-snug tracking-[-0.02em] md:text-[25px]">{friend.name}</h3>
            <p>{friend.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
