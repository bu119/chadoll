"use client";

import Image from "next/image";
import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { publishDiaryAction, updateDiaryAction, uploadPhotoAction } from "@/app/diaries/actions";
import { readTakenDate, shrink } from "@/components/diaries/prepare";
import { UnusedPhotosChoice } from "@/components/diaries/UnusedPhotosChoice";
import { CancelEdit } from "@/components/ui/CancelEdit";
import { Choice } from "@/components/ui/Choice";
import { DateField } from "@/components/ui/DateField";
import { diaryCategories } from "@/content/diary";
import type { DiaryDraft } from "@/lib/upload";
import { MAX_PHOTOS, topicProblem, uploadTopics, type UnusedPhotos } from "@/lib/upload-options";

/** 고른 사진. 이미 올라가 있으면 uploadedId 가, 아직이면 blob 이 있다. */
type Picked = { key: string; url: string; blob?: Blob; takenDate: string | null; uploadedId?: string };

const field = "min-h-14 w-full rounded-xl border border-shade bg-paper px-4";
const label = "mb-2 mt-7 block font-semibold";
// legend 의 위 여백은 브라우저가 무시할 때가 있어 묶음(fieldset)에 준다.
const legend = "mb-2 block font-semibold";

/** 사진 한 장. 왼쪽 위에 대표 표시, 오른쪽 위에 삭제, 아래에 순서 바꾸는 화살표를 둔다. */
function PhotoTile({ url, index, count, onMove, onRemove }: {
  url: string;
  index: number;
  count: number;
  onMove: (step: -1 | 1) => void;
  onRemove: () => void;
}) {
  const name = `${index + 1}번째 사진`;
  const arrow = "press flex min-h-12 flex-1 items-center justify-center rounded-full disabled:opacity-25";

  return (
    <li>
      <div className="relative aspect-[3/4]">
        <Image src={url} alt={index === 0 ? "대표 사진" : `고른 사진 ${index + 1}`} fill sizes="160px" className="rounded-[3px] object-cover" />
        {index === 0 ? (
          <span className="absolute bottom-1.5 left-1.5 rounded-full bg-paper px-2.5 py-0.5 text-base font-semibold">대표</span>
        ) : null}
        {/* 보이는 동그라미는 작게, 누르는 자리는 48px 로 둔다. */}
        <button type="button" onClick={onRemove} aria-label={`${name} 삭제`} className="press absolute right-0 top-0 flex size-12 items-start justify-end p-1.5">
          <span className="flex size-7 items-center justify-center rounded-full bg-ink text-paper">
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </span>
        </button>
      </div>
      {count > 1 ? (
        <div className="flex">
          <button type="button" onClick={() => onMove(-1)} disabled={index === 0} aria-label={`${name} 앞으로 옮기기`} className={arrow}>
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" onClick={() => onMove(1)} disabled={index === count - 1} aria-label={`${name} 뒤로 옮기기`} className={arrow}>
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      ) : null}
    </li>
  );
}

const savedPhotos = (draft?: DiaryDraft): Picked[] =>
  draft?.photos.map(({ id, src }) => ({ key: id, url: src, takenDate: null, uploadedId: id })) ?? [];

/** 일기 쓰기. draft 를 주면 그 일기를 고치는 화면이 되고, 미리보기 없이 바로 저장한다. */
export function DiaryForm({ draft }: { draft?: DiaryDraft }) {
  const [photos, setPhotos] = useState<Picked[]>(() => savedPhotos(draft));
  const [unused, setUnused] = useState<UnusedPhotos>("keep");
  const [taken, setTaken] = useState(draft?.taken ?? "");
  const [title, setTitle] = useState(draft?.title ?? "");
  const [body, setBody] = useState(draft?.body ?? "");
  const [category, setCategory] = useState(draft?.category ?? "");
  const [topic, setTopic] = useState(draft?.topic ?? "");
  const [step, setStep] = useState<"write" | "preview" | "done">("write");
  const [busy, setBusy] = useState("");
  const [message, setMessage] = useState("");
  const [slug, setSlug] = useState("");
  const top = useRef<HTMLHeadingElement>(null);
  const textOnly = draft?.textOnly ?? false;
  const removed = draft?.photos.filter((item) => !photos.some((photo) => photo.uploadedId === item.id)).length ?? 0;

  // 단계가 바뀌면 맨 위 제목부터 읽게 한다.
  useEffect(() => {
    top.current?.focus();
  }, [step]);

  async function pick(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []).slice(0, MAX_PHOTOS - photos.length);
    event.target.value = "";
    setMessage("");
    setBusy("사진 준비 중");
    try {
      const added: Picked[] = [];
      for (const file of files) {
        const takenDate = await readTakenDate(file);
        const blob = await shrink(file);
        added.push({ key: crypto.randomUUID(), url: URL.createObjectURL(blob), blob, takenDate });
      }
      setPhotos((list) => [...list, ...added]);
      const first = photos[0]?.takenDate ?? added[0]?.takenDate;
      if (!taken && first) setTaken(first);
    } catch {
      setMessage("읽을 수 없는 사진이 있어요. 다른 사진을 골라 주세요.");
    }
    setBusy("");
  }

  /** 순서를 바꾸거나 뺀 목록을 넣는다. 날짜를 직접 고치지 않았으면 새 대표 사진의 날짜를 따라간다. */
  function arrange(next: Picked[]) {
    const date = next[0]?.takenDate;
    if (date && (!taken || taken === photos[0]?.takenDate)) setTaken(date);
    setPhotos(next);
  }

  function move(index: number, step: -1 | 1) {
    const next = [...photos];
    [next[index], next[index + step]] = [next[index + step], next[index]];
    arrange(next);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const missing = photos.length === 0 ? "사진을 골라 주세요." : !category ? "분류를 골라 주세요." : !topic ? "사진첩 주제를 골라 주세요." : textOnly ? "" : topicProblem(topic, [taken]);
    setMessage(missing);
    if (missing) return;
    if (draft) void send();
    else setStep("preview");
  }

  /** 아직 올리지 않은 사진을 올린 뒤 일기를 등록하거나 저장한다. */
  async function send() {
    setMessage("");
    try {
      const photoIds: string[] = [];
      for (const [i, photo] of photos.entries()) {
        let id = photo.uploadedId;
        if (!id && photo.blob) {
          setBusy(`올리는 중 ${i + 1}/${photos.length}`);
          const form = new FormData();
          form.set("photo", photo.blob, "photo.jpg");
          const result = await uploadPhotoAction(form);
          if (!result.ok) throw new Error(result.message);
          id = result.id;
          // 다시 눌렀을 때 같은 사진을 또 올리지 않는다.
          photo.uploadedId = id;
        }
        if (id) photoIds.push(id);
      }
      setBusy(draft ? "저장하는 중" : "등록하는 중");
      const input = { title, category, body, topic, taken, photoIds };
      const result = draft ? await updateDiaryAction(draft.slug, input, unused) : await publishDiaryAction(input);
      if (!result.ok) throw new Error(result.message);
      setSlug(result.slug);
      setStep("done");
    } catch (error) {
      // 저장한 뒤 일기로 옮기는 신호는 Next 에 넘긴다. 화면 상태가 남을 수 있어 "저장하는 중"을 먼저 푼다.
      setBusy("");
      unstable_rethrow(error);
      setMessage(
        error instanceof Error && /[가-힣]/.test(error.message)
          ? error.message
          : `${draft ? "저장" : "등록"}하지 못했어요. 다시 눌러 주세요.`,
      );
    }
    setBusy("");
  }

  const photoOrder = (list: Picked[]) => list.map((photo) => photo.key).join();
  const isChanged = (saved: DiaryDraft) =>
    title !== saved.title ||
    body !== saved.body ||
    category !== saved.category ||
    topic !== saved.topic ||
    taken !== saved.taken ||
    photoOrder(photos) !== photoOrder(savedPhotos(saved));

  function reset(saved: DiaryDraft) {
    setPhotos(savedPhotos(saved));
    setUnused("keep");
    setTaken(saved.taken);
    setTitle(saved.title);
    setBody(saved.body);
    setCategory(saved.category);
    setTopic(saved.topic);
    setMessage("");
  }

  const heading = (text: string) => (
    <h1 ref={top} tabIndex={-1} className="text-[2.375rem] font-bold leading-tight tracking-[-0.03em] outline-none">
      {text}
    </h1>
  );

  if (step === "done") {
    return (
      <div>
        {heading("등록했어요")}
        <p className="mt-2.5 text-shade">일기장과 사진첩에서 볼 수 있어요.</p>
        <Link href={`/diaries/${slug}`} className="btn mt-7 w-full">
          일기 보기
        </Link>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- 새로 쓰기는 화면을 새로 열어 처음부터 시작한다. */}
        <a href="/diaries/new" className="btn-line mt-3 w-full">
          새 일기 쓰기
        </a>
      </div>
    );
  }

  if (step === "preview") {
    return (
      <div>
        <p className="text-shade">이렇게 보여요. 아직 등록하지 않았어요.</p>
        <div className="mt-5">
          <p className="text-shade">
            {taken.slice(0, 4)}년 {Number(taken.slice(5, 7))}월 · {category}
          </p>
          {heading(title)}
        </div>
        <div className="mt-4 grid gap-3">
          {photos.map((photo, i) => (
            // eslint-disable-next-line @next/next/no-img-element -- 아직 올리지 않은 휴대폰 속 사진이다.
            <img key={photo.key} src={photo.url} alt={`고른 사진 ${i + 1}`} className="w-full rounded-[3px]" />
          ))}
        </div>
        <div className="mt-5 space-y-4 text-xl leading-[1.85]">
          {body.split("\n").filter((line) => line.trim()).map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
        <p role="alert" className="mt-5 font-semibold">
          {message}
        </p>
        <button type="button" onClick={send} disabled={Boolean(busy)} className="btn mt-3 w-full disabled:opacity-60">
          {busy || "등록"}
        </button>
        <button type="button" onClick={() => setStep("write")} disabled={Boolean(busy)} className="btn-line mt-3 w-full">
          수정
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit}>
      {heading(draft ? "일기 수정" : "새 일기 쓰기")}

      {textOnly ? (
        <p className="mt-2.5 text-shade">처음부터 있던 일기라 제목, 글, 분류를 수정할 수 있어요.</p>
      ) : (
        <>
          <p className={label}>사진</p>
          {photos.length > 1 ? <p className="-mt-1 mb-3 text-shade">화살표로 순서를 바꿔요. 맨 앞 사진이 대표예요.</p> : null}
          <ul className="grid grid-cols-3 gap-2">
            {photos.map((photo, i) => (
              <PhotoTile
                key={photo.key}
                url={photo.url}
                index={i}
                count={photos.length}
                onMove={(step) => move(i, step)}
                onRemove={() => arrange(photos.filter((item) => item.key !== photo.key))}
              />
            ))}
            {photos.length < MAX_PHOTOS ? (
              <li>
                <label className="flex aspect-[3/4] cursor-pointer items-center justify-center rounded-[3px] border border-dashed border-shade text-center text-shade has-focus-visible:outline-2">
                  {busy || "사진 추가"}
                  <input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={pick} disabled={Boolean(busy)} className="sr-only" />
                </label>
              </li>
            ) : null}
          </ul>
          {removed > 0 ? (
            <UnusedPhotosChoice label={`뺀 사진 ${removed}장은 어떻게 할까요?`} value={unused} onChange={setUnused} />
          ) : null}

          <label htmlFor="taken" className={label}>
            찍은 날
          </label>
          <DateField id="taken" value={taken} onChange={setTaken} />
        </>
      )}

      <label htmlFor="title" className={label}>
        제목
      </label>
      <input id="title" required maxLength={40} value={title} onChange={(e) => setTitle(e.target.value)} className={field} />

      <label htmlFor="body" className={label}>
        일기
      </label>
      <textarea id="body" required maxLength={2000} rows={6} value={body} onChange={(e) => setBody(e.target.value)} className={`${field} py-3`} />

      <fieldset className="mt-7">
        <legend className={legend}>분류</legend>
        <div className="flex flex-wrap gap-2">
          {diaryCategories.map((name) => (
            <Choice key={name} name="category" value={name} current={category === name} onChange={setCategory}>
              {name}
            </Choice>
          ))}
        </div>
      </fieldset>

      {textOnly ? null : (
        <fieldset className="mt-7">
          <legend className={legend}>사진첩 어디에 둘까요?</legend>
          <div className="flex flex-wrap gap-2">
            {uploadTopics.map((item) => (
              <Choice key={item.id} name="topic" value={item.id} current={topic === item.id} onChange={setTopic}>
                {item.title}
              </Choice>
            ))}
          </div>
        </fieldset>
      )}

      <p role="alert" className="mt-6 font-semibold">
        {message}
      </p>
      {draft ? (
        <div className="mt-3 grid grid-cols-2 gap-3">
          <CancelEdit
            backTo={`/diaries/${draft.slug}`}
            changed={isChanged(draft)}
            disabled={Boolean(busy)}
            onReset={() => reset(draft)}
          />
          <button type="submit" disabled={Boolean(busy)} className="btn px-4 disabled:opacity-60">
            {busy || "저장"}
          </button>
        </div>
      ) : (
        <button type="submit" disabled={Boolean(busy)} className="btn mt-3 w-full disabled:opacity-60">
          미리보기
        </button>
      )}
    </form>
  );
}
