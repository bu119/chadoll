"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { publishDiaryAction, uploadPhotoAction } from "@/app/nuna/actions";
import { readTakenDate, shrink } from "@/components/nuna/prepare";
import { chipClass } from "@/components/ui/Chip";
import { diaryCategories } from "@/content/diary";
import { MAX_PHOTOS, uploadTopics } from "@/lib/upload-options";

type Picked = { key: string; url: string; blob: Blob; takenDate: string | null; uploadedId?: string };

const field = "min-h-14 w-full rounded-xl border border-shade bg-paper px-4";
const label = "mb-2 mt-7 block font-semibold";

function Choice({ name, value, current, onChange, children }: {
  name: string;
  value: string;
  current: boolean;
  onChange: (value: string) => void;
  children: string;
}) {
  return (
    <label className={`${chipClass(current)} cursor-pointer has-focus-visible:outline-2`}>
      <input type="radio" name={name} value={value} checked={current} onChange={() => onChange(value)} className="sr-only" />
      {children}
    </label>
  );
}

export function DiaryForm() {
  const [photos, setPhotos] = useState<Picked[]>([]);
  const [taken, setTaken] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState("");
  const [topic, setTopic] = useState("");
  const [step, setStep] = useState<"write" | "preview" | "done">("write");
  const [busy, setBusy] = useState("");
  const [message, setMessage] = useState("");
  const [slug, setSlug] = useState("");
  const top = useRef<HTMLHeadingElement>(null);

  // 단계가 바뀌면 맨 위 제목부터 읽게 한다.
  useEffect(() => {
    top.current?.focus();
  }, [step]);

  async function pick(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []).slice(0, MAX_PHOTOS - photos.length);
    event.target.value = "";
    setMessage("");
    setBusy("사진을 준비하는 중");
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

  function remove(key: string) {
    setPhotos((list) => list.filter((item) => item.key !== key));
  }

  function preview(event: FormEvent) {
    event.preventDefault();
    const missing = photos.length === 0 ? "사진을 골라 주세요." : !category ? "분류를 골라 주세요." : !topic ? "사진첩 주제를 골라 주세요." : "";
    setMessage(missing);
    if (!missing) setStep("preview");
  }

  async function publish() {
    setMessage("");
    try {
      const photoIds: string[] = [];
      for (const [i, photo] of photos.entries()) {
        let id = photo.uploadedId;
        if (!id) {
          setBusy(`사진 올리는 중 ${i + 1}/${photos.length}`);
          const form = new FormData();
          form.set("photo", photo.blob, "photo.jpg");
          const result = await uploadPhotoAction(form);
          if (!result.ok) throw new Error(result.message);
          id = result.id;
          // 다시 눌렀을 때 같은 사진을 또 올리지 않는다.
          photo.uploadedId = id;
        }
        photoIds.push(id);
      }
      setBusy("일기를 올리는 중");
      const result = await publishDiaryAction({ title, category, body, topic, taken, photoIds });
      if (!result.ok) throw new Error(result.message);
      setSlug(result.slug);
      setStep("done");
    } catch (error) {
      setMessage(error instanceof Error && /[가-힣]/.test(error.message) ? error.message : "올리지 못했어요. 다시 눌러 주세요.");
    }
    setBusy("");
  }

  const heading = (text: string) => (
    <h1 ref={top} tabIndex={-1} className="text-[2.375rem] font-bold leading-tight tracking-[-0.03em] outline-none">
      {text}
    </h1>
  );

  if (step === "done") {
    return (
      <div>
        {heading("올렸어요")}
        <p className="mt-2.5 text-shade">일기장과 사진첩에서 볼 수 있어요.</p>
        <Link href={`/stories/${slug}`} className="btn mt-7 w-full">
          올린 일기 보기
        </Link>
        {/* 새로 쓰기는 화면을 새로 열어 처음부터 시작한다. */}
        <a href="/nuna" className="btn-line mt-3 w-full">
          하나 더 쓰기
        </a>
      </div>
    );
  }

  if (step === "preview") {
    return (
      <div>
        <p className="text-shade">이렇게 보여요. 아직 올리지 않았어요.</p>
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
        <button type="button" onClick={publish} disabled={Boolean(busy)} className="btn mt-3 w-full disabled:opacity-60">
          {busy || "올리기"}
        </button>
        <button type="button" onClick={() => setStep("write")} disabled={Boolean(busy)} className="btn-line mt-3 w-full">
          다시 고치기
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={preview}>
      {heading("새 일기 쓰기")}

      <p className={label}>사진</p>
      <ul className="grid grid-cols-3 gap-2">
        {photos.map((photo, i) => (
          <li key={photo.key}>
            {/* eslint-disable-next-line @next/next/no-img-element -- 아직 올리지 않은 휴대폰 속 사진이다. */}
            <img src={photo.url} alt={i === 0 ? "대표 사진" : `고른 사진 ${i + 1}`} className="aspect-[3/4] w-full rounded-[3px] object-cover" />
            <button type="button" onClick={() => remove(photo.key)} className="min-h-12 w-full underline underline-offset-4">
              {i === 0 ? "대표 · 빼기" : "빼기"}
            </button>
          </li>
        ))}
        {photos.length < MAX_PHOTOS ? (
          <li>
            <label className="flex aspect-[3/4] cursor-pointer items-center justify-center rounded-[3px] border border-dashed border-shade text-center text-shade has-focus-visible:outline-2">
              {busy || "사진 더하기"}
              <input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={pick} disabled={Boolean(busy)} className="sr-only" />
            </label>
          </li>
        ) : null}
      </ul>

      <label htmlFor="taken" className={label}>
        찍은 날
      </label>
      <input id="taken" type="date" required value={taken} onChange={(e) => setTaken(e.target.value)} className={field} />

      <label htmlFor="title" className={label}>
        제목
      </label>
      <input id="title" required maxLength={40} value={title} onChange={(e) => setTitle(e.target.value)} className={field} />

      <label htmlFor="body" className={label}>
        일기
      </label>
      <textarea id="body" required maxLength={2000} rows={6} value={body} onChange={(e) => setBody(e.target.value)} className={`${field} py-3`} />

      <fieldset>
        <legend className={label}>분류</legend>
        <div className="flex flex-wrap gap-2">
          {diaryCategories.map((name) => (
            <Choice key={name} name="category" value={name} current={category === name} onChange={setCategory}>
              {name}
            </Choice>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={label}>사진첩 어디에 둘까요?</legend>
        <div className="flex flex-wrap gap-2">
          {uploadTopics.map((item) => (
            <Choice key={item.id} name="topic" value={item.id} current={topic === item.id} onChange={setTopic}>
              {item.title}
            </Choice>
          ))}
        </div>
      </fieldset>

      <p role="alert" className="mt-6 font-semibold">
        {message}
      </p>
      <button type="submit" disabled={Boolean(busy)} className="btn mt-3 w-full disabled:opacity-60">
        미리 보기
      </button>
    </form>
  );
}
