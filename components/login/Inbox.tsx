"use client";

import { useState, useTransition } from "react";
import { deleteCommentAction } from "@/app/diaries/[slug]/actions";
import { deleteGuestEntryAction } from "@/app/guestbook/actions";
import { DeleteDialog } from "@/components/guestbook/DeleteDialog";
import { MoreLink } from "@/components/ui/MoreLink";
import { SectionHead } from "@/components/ui/SectionHead";
import type { InboxEntry } from "@/lib/inbox";

/** 처음에, 그리고 "더 보기"를 누를 때마다 보여주는 글 수 */
const STEP = 10;
const TITLE_ID = "inbox";

/** 일기와 방명록은 번호를 따로 매겨서 어디에 남긴 글인지 함께 적는다. */
const keyOf = (entry: InboxEntry) => `${entry.diary ? "diary" : "guestbook"}-${entry.id}`;

/** 방문자가 최근에 남긴 말. 읽지 못했으면 entries 가 null 이다. 그 일기나 방명록으로 바로 가거나 그 자리에서 삭제한다. */
export function Inbox({ entries: loaded }: { entries: InboxEntry[] | null }) {
  const entries = loaded ?? [];
  const [shown, setShown] = useState(STEP);
  const [asking, setAsking] = useState<InboxEntry | null>(null);
  const [notice, setNotice] = useState("");
  const [pending, start] = useTransition();

  function remove(entry: InboxEntry) {
    setNotice("");
    start(async () => {
      const result = await (entry.diary ? deleteCommentAction(entry.id) : deleteGuestEntryAction(entry.id)).catch(() => null);
      if (!result?.ok) {
        // 로그인이 끝났거나 이미 삭제된 글이면, 새로 고쳤을 때 로그인 칸이나 바뀐 목록이 나온다.
        setNotice(result ? "삭제하지 못했어요. 화면을 새로 고쳐 주세요." : "잘 안됐어요. 다시 눌러 주세요.");
        return;
      }
      // 글과 버튼이 함께 사라지므로 목록 제목으로 초점을 옮긴다. 창이 열려 있으면 바깥으로 옮길 수 없어 먼저 닫는다.
      document.querySelector<HTMLDialogElement>("dialog[open]")?.close();
      document.getElementById(TITLE_ID)?.focus({ preventScroll: true });
      setAsking(null);
    });
  }

  return (
    <section aria-labelledby={TITLE_ID} className="mt-12">
      <SectionHead id={TITLE_ID} title="최근에 남긴 말" />
      {entries.length === 0 ? <p className="text-shade">{loaded ? "아직 남긴 말이 없어요." : "지금은 불러오지 못했어요. 화면을 새로 고쳐 주세요."}</p> : null}
      <ul>
        {entries.slice(0, shown).map((entry) => (
          <li key={keyOf(entry)} className="border-t border-apricot pb-3 pt-6">
            <p className="text-base font-bold text-shade [overflow-wrap:anywhere]">{entry.nickname}</p>
            <p className="mt-2 whitespace-pre-line text-xl leading-[1.7] [overflow-wrap:anywhere]">{entry.message}</p>
            <p className="mt-2 text-base text-shade">{entry.date}</p>
            <div className="flex items-center justify-between gap-4">
              {entry.diary ? (
                <MoreLink href={`/diaries/${entry.diary.slug}#comments`}>{`“${entry.diary.title}” 일기 보기`}</MoreLink>
              ) : (
                <MoreLink href="/guestbook">방명록 보기</MoreLink>
              )}
              <button
                type="button"
                onClick={() => {
                  setNotice("");
                  setAsking(entry);
                }}
                className="press -mr-3 min-h-12 shrink-0 px-3 text-base text-shade underline-offset-[6px] hover:text-ink hover:underline"
              >
                삭제
              </button>
            </div>
          </li>
        ))}
      </ul>
      {entries.length > shown ? (
        <button type="button" onClick={() => setShown(shown + STEP)} className="btn-line mt-4 w-full">
          더 보기
        </button>
      ) : null}
      {asking ? (
        <DeleteDialog
          key={keyOf(asking)}
          entry={asking}
          pending={pending}
          notice={notice}
          onDelete={() => remove(asking)}
          onClose={() => setAsking(null)}
        />
      ) : null}
    </section>
  );
}
