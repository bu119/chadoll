import type { ReactNode } from "react";
import { AgeText } from "@/components/home/AgeText";
import { Kicker } from "@/components/ui/Kicker";
import { MoreLink } from "@/components/ui/MoreLink";
import { Photo } from "@/components/ui/Photo";
import { profilePhoto } from "@/lib/gallery";
import { getTodaySnapshot } from "@/lib/today";
import { chadol } from "@/lib/site";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-apricot py-4 sm:grid-cols-[8rem_1fr]">
      <dt className="text-base leading-7 text-shade">{label}</dt>
      <dd className="break-keep text-xl text-ink">{children}</dd>
    </div>
  );
}

/** 소개 페이지 첫머리: 성격 소개와 프로필 */
export async function Profile() {
  const { age } = await getTodaySnapshot();

  return (
    <section aria-labelledby="profile-title" className="px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16">
      {/* 휴대폰: 라벨 → 제목 → 사진 → 소개 글 → 표 (홈 HELLO 처럼 사진을 먼저 보인다).
          데스크톱: 왼쪽에 제목·소개 글·표, 오른쪽에 사진. 라벨은 격자 밖 위에 두어, 사진 윗줄이 제목(차돌이는요)과 맞는다. */}
      <div className="mx-auto max-w-6xl">
        <Kicker className="mb-4">ABOUT</Kicker>
      </div>
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-12 md:gap-x-8 md:gap-y-0">
        <h1
          id="profile-title"
          className="text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl md:col-span-6 md:row-start-1"
        >
          차돌이는요
        </h1>

        <Photo
          photo={profilePhoto}
          preload
          sizes="(min-width: 768px) 40vw, 100vw"
          caption="안녕하세요, 김차돌이에요."
          className="md:col-span-5 md:col-start-8 md:row-span-2 md:row-start-1"
        />

        <div className="md:col-span-6 md:row-start-2 md:mt-8">
          {/* 성격 두 문장을 한 단락으로. 본문 크기(20px)는 홈 HELLO 소개 글과 같고, 태블릿부터 한 문장씩 한 줄에 둔다. */}
          <p className="break-keep text-xl leading-[1.75] text-ink">
            <span className="sm:block">{chadol.personality}</span> <span className="sm:block">{chadol.temper}</span>
          </p>

          <dl className="mt-12 border-b border-apricot">
            <Row label="이름">{chadol.fullName}</Row>
            <Row label="견종">{chadol.breedName}</Row>
            <Row label="나이">
              <AgeText serverAge={age} />살{" "}
              <span className="text-lg text-shade">
                ({chadol.birth.year}년 {chadol.birth.month}월생)
              </span>
            </Row>
            <Row label="별명">{chadol.nicknames.join(", ")}</Row>
            <Row label="좋아하는 것">{chadol.likes.join(", ")}</Row>
            <Row label="싫어하는 것">
              {chadol.dislikes.join(", ")}
              {/* 덧붙임은 줄 중간에서 끊기지 않게 아래 줄에 따로 둔다. */}
              <span className="mt-1 block text-lg text-shade">{chadol.dislikesNote}</span>
            </Row>
          </dl>

          {/* 페이지 끝의 "솜뭉치에서 신사로"로 바로 내려가는 입구 */}
          <MoreLink href="#timeline" arrow="↓" className="mt-6">
            자란 모습 보러 가기
          </MoreLink>
        </div>
      </div>
    </section>
  );
}
