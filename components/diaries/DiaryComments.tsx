"use client";

import { useState, useSyncExternalStore } from "react";
import { addCommentAction, deleteCommentAction, editCommentAction } from "@/app/diaries/[slug]/actions";
import { GuestForm } from "@/components/guestbook/GuestForm";
import { GuestList } from "@/components/guestbook/GuestList";
import { loadReactions, useReactions } from "@/components/likes/reactions";
import { SectionHead } from "@/components/ui/SectionHead";
import type { GuestEntry, GuestInput } from "@/lib/guest";
import { ADMIN_MARK } from "@/lib/upload-options";

const TITLE_ID = "comments";

const subscribe = () => () => {};
const isMarked = () => document.cookie.split("; ").includes(`${ADMIN_MARK}=1`);

/** 일기 끝에 남기는 말. 읽는 데 방해되지 않게 쓰는 칸은 한 줄로 접어 두고, 누르면 펼친다. */
export function DiaryComments({ slug, comments }: { slug: string; comments: GuestEntry[] }) {
  const [writing, setWriting] = useState(false);
  const admin = useSyncExternalStore(subscribe, isMarked, () => false);
  const { comments: mine } = useReactions();

  async function add(input: GuestInput) {
    const result = await addCommentAction(slug, input);
    // 방금 쓴 글에 수정·삭제가 보이게 이 기기에서 쓴 글을 다시 읽는다.
    if (result.ok) void loadReactions(true);
    return result;
  }

  return (
    <section
      aria-labelledby={TITLE_ID}
      // 데스크톱은 위의 글·사진과 같은 두 단에 맞춘다.
      className="wrap mt-16 md:mt-24 md:grid md:grid-cols-[5fr_7fr] md:gap-[72px]"
    >
      <SectionHead id={TITLE_ID} title="차돌이에게 남긴 말" />
      <div>
        {writing ? (
          <GuestForm add={add} placeholder="차돌아, 이날 재미있었어?" autoFocus />
        ) : (
          <button
            type="button"
            onClick={() => setWriting(true)}
            className="press min-h-14 w-full cursor-text rounded-xl border border-shade px-4 text-left text-shade hover:bg-honey"
          >
            이 일기에 한마디 남기기
          </button>
        )}
        <div className="mt-8">
          <GuestList
            entries={comments}
            rights={{ admin, mine }}
            edit={(id, input) => editCommentAction(slug, id, input)}
            remove={(id) => deleteCommentAction(slug, id)}
            titleId={TITLE_ID}
            emptyText="아직 남긴 말이 없어요. 첫 번째로 남겨 주세요."
          />
        </div>
      </div>
    </section>
  );
}
