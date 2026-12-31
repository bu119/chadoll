"use client";

import { Suspense, use, useState, useTransition, type FormEvent } from "react";
import { deleteGuestEntryAction, editGuestEntryAction, type GuestResult } from "@/app/guestbook/actions";
import { DeleteDialog } from "@/components/guestbook/DeleteDialog";
import { GuestFields } from "@/components/guestbook/GuestFields";
import { SectionHead } from "@/components/ui/SectionHead";
import { ToTop } from "@/components/ui/ToTop";
import type { GuestEntry, GuestRights } from "@/lib/guestbook";

/** 처음에, 그리고 "더 보기"를 누를 때마다 보여주는 글 수 */
const STEP = 20;

const textButton = "press min-h-12 px-3 text-shade underline decoration-apricot underline-offset-[6px] hover:text-ink";
const TITLE_ID = "guests";

type Mode = "read" | "edit" | "delete";

/** 나타날 때 초점을 옮긴다. 누른 버튼이 사라져도 화면 읽기 프로그램이 이어서 읽게 한다. */
const focusOnMount = (element: HTMLElement | null) => element?.focus();

/** 글을 쓴 기기에는 수정·지우기, 누나에게는 지우기만 보인다. */
function Tools({ id, rights, edited, onSelect }: {
  id: number;
  rights: Promise<GuestRights>;
  /** 방금 수정 화면을 닫았는지. "수정" 버튼으로 초점을 돌려준다. */
  edited: boolean;
  onSelect: (mode: Mode) => void;
}) {
  const { admin, mine } = use(rights);
  const own = mine.includes(id);
  if (!own && !admin) return null;
  return (
    <div className="-mr-3 flex">
      {own ? (
        <button type="button" ref={edited ? focusOnMount : undefined} onClick={() => onSelect("edit")} className={textButton}>
          수정
        </button>
      ) : null}
      <button type="button" onClick={() => onSelect("delete")} className={textButton}>
        지우기
      </button>
    </div>
  );
}

function Entry({ entry, rights }: { entry: GuestEntry; rights: Promise<GuestRights> }) {
  const [mode, setMode] = useState<Mode>("read");
  const [edited, setEdited] = useState(false);
  const [draft, setDraft] = useState({ nickname: "", message: "" });
  const [notice, setNotice] = useState("");
  const [pending, start] = useTransition();

  function select(next: Mode) {
    setNotice("");
    setDraft({ nickname: entry.nickname, message: entry.message });
    setEdited(next === "edit");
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

  function remove() {
    run(async () => {
      const result = await deleteGuestEntryAction(entry.id);
      if (result.ok) {
        // 글과 버튼이 함께 사라지므로 목록 제목으로 초점을 옮긴다. 확인 창이 열려 있으면 바깥으로 옮길 수 없어 먼저 닫는다.
        document.querySelector<HTMLDialogElement>("dialog[open]")?.close();
        document.getElementById(TITLE_ID)?.focus({ preventScroll: true });
      }
      return result;
    });
  }

  return (
    <li className="border-t border-apricot pb-3 pt-6">
      {mode === "edit" ? (
        <form onSubmit={save}>
          <h3 className="mb-4 text-[22px] font-semibold">글 수정</h3>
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
          {/* 편지처럼 글을 먼저 크게 두고, 이름과 날짜는 끝에 적는다. */}
          <p className="whitespace-pre-line text-xl leading-[1.7] [overflow-wrap:anywhere]">{entry.message}</p>
          <div className="mt-1 flex min-h-12 flex-wrap items-center justify-between gap-x-4">
            <p>
              <span className="mr-2.5 font-semibold">{entry.nickname}</span>
              <span className="text-base text-shade">{entry.date}</span>
            </p>
            <Suspense>
              <Tools id={entry.id} rights={rights} edited={edited} onSelect={select} />
            </Suspense>
          </div>
        </>
      )}
      {mode === "delete" ? (
        <DeleteDialog
          entry={entry}
          pending={pending}
          notice={notice}
          onDelete={remove}
          onClose={() => setMode("read")}
        />
      ) : null}
      {notice && mode !== "delete" ? (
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
      <SectionHead title="다녀간 친구들" id={TITLE_ID}>
        {entries.length > 0 ? <p className="text-shade">{entries.length}개의 한마디</p> : null}
      </SectionHead>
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
