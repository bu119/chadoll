"use client";

import { Suspense, use, useState, useTransition, type FormEvent } from "react";
import { deleteGuestEntryAction, editGuestEntryAction, type GuestResult } from "@/app/guestbook/actions";
import { GuestFields } from "@/components/guestbook/GuestFields";
import { SectionHead } from "@/components/ui/SectionHead";
import { ToTop } from "@/components/ui/ToTop";
import type { GuestEntry, GuestRights } from "@/lib/guestbook";

/** 처음에, 그리고 "더 보기"를 누를 때마다 보여주는 글 수 */
const STEP = 20;

const textButton = "press min-h-12 px-3 font-semibold text-shade hover:text-ink disabled:opacity-60";

type Mode = "read" | "edit" | "delete";

/** 나타날 때 초점을 옮긴다. 누른 버튼이 사라져도 화면 읽기 프로그램이 이어서 읽게 한다. */
const focusOnMount = (element: HTMLElement | null) => element?.focus();

/** 글을 쓴 기기에는 수정·지우기, 누나에게는 지우기만 보인다. */
function Tools({ id, rights, last, onSelect }: {
  id: number;
  rights: Promise<GuestRights>;
  /** 방금 닫은 화면. 그 화면을 연 버튼으로 초점을 돌려준다. */
  last: Mode;
  onSelect: (mode: Mode) => void;
}) {
  const { admin, mine } = use(rights);
  const own = mine.includes(id);
  if (!own && !admin) return null;
  return (
    <div className="-mr-3 flex">
      {own ? (
        <button type="button" ref={last === "edit" ? focusOnMount : undefined} onClick={() => onSelect("edit")} className={textButton}>
          수정
        </button>
      ) : null}
      <button type="button" ref={last === "delete" ? focusOnMount : undefined} onClick={() => onSelect("delete")} className={textButton}>
        지우기
      </button>
    </div>
  );
}

function Entry({ entry, rights }: { entry: GuestEntry; rights: Promise<GuestRights> }) {
  const [mode, setMode] = useState<Mode>("read");
  const [last, setLast] = useState<Mode>("read");
  const [draft, setDraft] = useState({ nickname: "", message: "" });
  const [notice, setNotice] = useState("");
  const [pending, start] = useTransition();

  function select(next: Mode) {
    setNotice("");
    setDraft({ nickname: entry.nickname, message: entry.message });
    setLast(next);
    setMode(next);
  }

  function run(work: () => Promise<GuestResult>) {
    setNotice("");
    start(async () => {
      const result = await work().catch(() => ({ ok: false as const, message: "잘 안됐어요. 다시 눌러 주세요." }));
      if (result.ok) setMode("read");
      else setNotice(result.message);
    });
  }

  function save(event: FormEvent) {
    event.preventDefault();
    run(() => editGuestEntryAction(entry.id, draft));
  }

  return (
    <li className="border-t border-apricot py-5">
      {mode === "edit" ? (
        <form onSubmit={save}>
          <GuestFields value={draft} onChange={setDraft} autoFocus />
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button type="button" onClick={() => setMode("read")} disabled={pending} className="btn-line">
              취소
            </button>
            <button type="submit" disabled={pending} className="btn disabled:opacity-60">
              {pending ? "저장하는 중" : "저장"}
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-4">
            <p>
              <span className="mr-3 font-semibold">{entry.nickname}</span>
              <span className="text-base text-shade">{entry.date}</span>
            </p>
            {mode === "read" ? (
              <Suspense>
                <Tools id={entry.id} rights={rights} last={last} onSelect={select} />
              </Suspense>
            ) : null}
          </div>
          <p className="whitespace-pre-line [overflow-wrap:anywhere]">{entry.message}</p>
        </>
      )}
      {mode === "delete" ? (
        <div className="mt-4">
          <p ref={focusOnMount} tabIndex={-1} className="font-semibold outline-none">이 글을 지울까요? 지우면 되돌릴 수 없어요.</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <button type="button" onClick={() => setMode("read")} disabled={pending} className="btn-line">
              취소
            </button>
            <button type="button" onClick={() => run(() => deleteGuestEntryAction(entry.id))} disabled={pending} className="btn disabled:opacity-60">
              {pending ? "지우는 중" : "지우기"}
            </button>
          </div>
        </div>
      ) : null}
      {notice ? (
        <p role="alert" className="mt-3 font-semibold">
          {notice}
        </p>
      ) : null}
    </li>
  );
}

export function GuestList({ entries, rights }: { entries: GuestEntry[]; rights: Promise<GuestRights> }) {
  const [shown, setShown] = useState(STEP);

  return (
    <section>
      <SectionHead title="다녀간 친구들" />
      {entries.length === 0 ? <p className="text-shade">아직 남긴 글이 없어요. 첫 번째로 인사해 주세요.</p> : null}
      <ul>
        {entries.slice(0, shown).map((entry) => (
          <Entry key={entry.id} entry={entry} rights={rights} />
        ))}
      </ul>
      {entries.length > shown ? (
        <button type="button" onClick={() => setShown(shown + STEP)} className="btn-line mt-4 w-full">
          더 보기
        </button>
      ) : null}
      <ToTop />
    </section>
  );
}
