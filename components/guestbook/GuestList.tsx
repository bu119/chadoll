"use client";

import { Suspense, use, useState, useTransition, type FormEvent } from "react";
import type { GuestResult } from "@/app/guestbook/actions";
import { DeleteDialog } from "@/components/guestbook/DeleteDialog";
import { GuestFields } from "@/components/guestbook/GuestFields";
import type { GuestEntry, GuestInput, GuestRights } from "@/lib/guest";

/** 처음에, 그리고 "더 보기"를 누를 때마다 보여주는 글 수 */
const STEP = 20;

const textButton = "press min-h-12 px-3 text-base text-shade underline-offset-[6px] hover:text-ink hover:underline";

/** 글을 고치고 삭제하는 일. 방명록과 일기에서 같이 쓴다. */
type ListActions = {
  /** 서버에서 기다리지 않고 넘긴 값이거나, 브라우저에서 이미 읽은 값 */
  rights: GuestRights | Promise<GuestRights>;
  edit: (id: number, input: GuestInput) => Promise<GuestResult>;
  remove: (id: number) => Promise<GuestResult>;
  /** 글을 삭제한 뒤 초점을 옮길 목록 제목 */
  titleId: string;
};

type Mode = "read" | "edit" | "delete";

/** 나타날 때 초점을 옮긴다. 누른 버튼이 사라져도 화면 읽기 프로그램이 이어서 읽게 한다. */
const focusOnMount = (element: HTMLElement | null) => element?.focus();

/** 글을 쓴 기기에는 수정·삭제, 보호자에게는 삭제만 보인다. */
function Tools({ id, rights, edited, onSelect }: {
  id: number;
  rights: ListActions["rights"];
  /** 방금 수정 화면을 닫았는지. "수정" 버튼으로 초점을 돌려준다. */
  edited: boolean;
  onSelect: (mode: Mode) => void;
}) {
  const { admin, mine } = "then" in rights ? use(rights) : rights;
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
        삭제
      </button>
    </div>
  );
}

function Entry({ entry, rights, edit, remove, titleId }: ListActions & { entry: GuestEntry }) {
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
    run(() => edit(entry.id, draft));
  }

  function confirmDelete() {
    run(async () => {
      const result = await remove(entry.id);
      if (result.ok) {
        // 글과 버튼이 함께 사라지므로 목록 제목으로 초점을 옮긴다. 확인 창이 열려 있으면 바깥으로 옮길 수 없어 먼저 닫는다.
        document.querySelector<HTMLDialogElement>("dialog[open]")?.close();
        document.getElementById(titleId)?.focus({ preventScroll: true });
      }
      return result;
    });
  }

  return (
    <li className="border-t border-apricot pb-3 pt-6">
      {mode === "edit" ? (
        <form onSubmit={save}>
          <h3 className="sr-only">글 수정</h3>
          <GuestFields value={draft} onChange={setDraft} autoFocus="message" />
          <div className="mt-6 grid grid-cols-2 gap-3">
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
          {/* 이름 → 글 → 날짜. 날짜와 버튼은 맨 아랫줄에 모아 이름과 글만 먼저 읽히게 한다. */}
          <p className="text-base font-bold text-shade [overflow-wrap:anywhere]">{entry.nickname}</p>
          <p className="mt-2 whitespace-pre-line text-xl leading-[1.7] [overflow-wrap:anywhere]">{entry.message}</p>
          <div className="flex min-h-12 items-center justify-between gap-4">
            <p className="text-base text-shade">{entry.date}</p>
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
          onDelete={confirmDelete}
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

export function GuestList({ entries, emptyText, ...actions }: ListActions & { entries: GuestEntry[]; emptyText: string }) {
  const [shown, setShown] = useState(STEP);

  return (
    <>
      {entries.length === 0 ? <p className="text-shade">{emptyText}</p> : null}
      <ul>
        {entries.slice(0, shown).map((entry) => (
          <Entry key={entry.id} entry={entry} {...actions} />
        ))}
      </ul>
      {entries.length > shown ? (
        <button type="button" onClick={() => setShown(shown + STEP)} className="btn-line mt-4 w-full">
          더 보기
        </button>
      ) : null}
    </>
  );
}
