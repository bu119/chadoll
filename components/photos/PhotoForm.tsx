"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { uploadPhotoAction } from "@/app/diaries/actions";
import { addPhotosAction } from "@/app/photos/actions";
import { readTakenDate, shrink } from "@/components/diaries/prepare";
import { Choice } from "@/components/ui/Choice";
import { DateField } from "@/components/ui/DateField";
import { MAX_PHOTOS, photoHref, topicProblem, uploadTopics } from "@/lib/upload-options";

/** 고른 사진. 한 번 올라가면 uploadedId 가 생겨 다시 눌러도 또 올리지 않는다. */
type Picked = { key: string; url: string; blob: Blob; takenDate: string | null; uploadedId?: string };

/** "2022-09-20" → "2022.09.20" */
const dots = (date: string) => date.replaceAll("-", ".");

/** 일기 없이 사진만 사진첩에 올린다. */
export function PhotoForm() {
  const [photos, setPhotos] = useState<Picked[]>([]);
  const [topic, setTopic] = useState("");
  const [taken, setTaken] = useState("");
  const [busy, setBusy] = useState("");
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);
  const undated = photos.filter((photo) => !photo.takenDate).length;

  async function pick(event: ChangeEvent<HTMLInputElement>) {
    const chosen = Array.from(event.target.files ?? []);
    const files = chosen.slice(0, MAX_PHOTOS - photos.length);
    event.target.value = "";
    setMessage("");
    setBusy("사진을 준비하는 중");
    const added: Picked[] = [];
    let failed = 0;
    for (const file of files) {
      try {
        const takenDate = await readTakenDate(file);
        const blob = await shrink(file);
        added.push({ key: crypto.randomUUID(), url: URL.createObjectURL(blob), blob, takenDate });
      } catch {
        // 한 장을 읽지 못해도 나머지는 그대로 담는다.
        failed += 1;
      }
    }
    setPhotos((list) => [...list, ...added]);
    setMessage(
      [
        failed > 0 ? `사진 ${failed}장은 읽을 수 없어서 뺐어요.` : "",
        chosen.length > files.length ? `한 번에 ${MAX_PHOTOS}장까지라 ${chosen.length - files.length}장은 담지 않았어요.` : "",
      ]
        .filter(Boolean)
        .join(" "),
    );
    setBusy("");
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const missing = photos.length === 0 ? "사진을 골라 주세요." : !topic ? "사진첩 주제를 골라 주세요." : topicProblem(topic, photos.map((photo) => photo.takenDate ?? taken));
    setMessage(missing);
    if (missing) return;
    try {
      const saved: { id: string; taken: string }[] = [];
      for (const [i, photo] of photos.entries()) {
        if (!photo.uploadedId) {
          setBusy(`사진 올리는 중 ${i + 1}/${photos.length}`);
          const form = new FormData();
          form.set("photo", photo.blob, "photo.jpg");
          const result = await uploadPhotoAction(form);
          if (!result.ok) throw new Error(result.message);
          photo.uploadedId = result.id;
        }
        saved.push({ id: photo.uploadedId, taken: photo.takenDate ?? taken });
      }
      setBusy("등록하는 중");
      const result = await addPhotosAction(saved, topic);
      if (!result.ok) throw new Error(result.message);
      setDone(true);
    } catch (error) {
      setMessage(error instanceof Error && /[가-힣]/.test(error.message) ? error.message : "등록하지 못했어요. 다시 눌러 주세요.");
    }
    setBusy("");
  }

  const heading = (text: string) => <h1 className="text-[2.375rem] font-bold leading-tight tracking-[-0.03em]">{text}</h1>;

  if (done) {
    return (
      <div>
        {heading("등록했어요")}
        <p className="mt-2.5 text-shade">사진 {photos.length}장을 사진첩에 넣었어요.</p>
        {/* 날짜 순서대로 끼어 들어가 찾기 어려우므로, 방금 올린 첫 사진을 바로 연다. */}
        <Link href={photoHref(topic, photos[0].uploadedId ?? "")} className="btn mt-7 w-full">
          사진 보기
        </Link>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- 더 올리기는 화면을 새로 열어 처음부터 시작한다. */}
        <a href="/photos/new" className="btn-line mt-3 w-full">
          사진 더 올리기
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit}>
      {heading("사진 올리기")}

      {/* 올리는 동안에는 고른 것을 바꾸지 못하게 한꺼번에 잠근다. */}
      <fieldset disabled={Boolean(busy)} className="contents">
        <ul className="mt-7 grid grid-cols-3 gap-2">
          {photos.map((photo, i) => (
            <li key={photo.key} className="relative">
              <div className="relative aspect-[3/4]">
                <Image src={photo.url} alt={`고른 사진 ${i + 1}`} fill sizes="160px" className="rounded-[3px] object-cover" />
              </div>
              <p className={`mt-1 whitespace-nowrap text-base lining-nums tabular-nums ${photo.takenDate || taken ? "text-shade" : "font-semibold"}`}>
                {photo.takenDate || taken ? dots(photo.takenDate ?? taken) : "날짜 없음"}
              </p>
              {/* 보이는 동그라미는 작게, 누르는 자리는 48px 로 둔다. */}
              <button
                type="button"
                onClick={() => setPhotos((list) => list.filter((item) => item.key !== photo.key))}
                disabled={Boolean(busy)}
                aria-label={`${i + 1}번째 사진 빼기`}
                className="press absolute right-0 top-0 flex size-12 items-start justify-end p-1.5"
              >
                <span className="flex size-7 items-center justify-center rounded-full bg-ink text-paper">
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </span>
              </button>
            </li>
          ))}
          {photos.length < MAX_PHOTOS ? (
            // 처음에는 꼭 해야 할 일이라 한 줄을 다 쓰고, 고른 뒤에는 사진 옆의 한 칸이 된다.
            <li className={photos.length === 0 ? "col-span-3" : ""}>
              <label
                className={`press flex cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-shade text-center hover:bg-honey has-focus-visible:outline-2 ${
                  photos.length === 0 ? "min-h-44 rounded-xl" : "aspect-[3/4] rounded-[3px]"
                }`}
              >
                <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                <span className="font-semibold">{photos.length === 0 ? "사진 고르기" : "더 고르기"}</span>
                {photos.length === 0 ? <span className="text-shade">한 번에 {MAX_PHOTOS}장까지</span> : null}
                <input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={pick} disabled={Boolean(busy)} className="sr-only" />
              </label>
            </li>
          ) : null}
        </ul>

        {undated > 0 ? (
          <>
            <label htmlFor="taken" className="mb-2 mt-7 block font-semibold">
              찍은 날
            </label>
            {undated < photos.length ? <p className="mb-3 text-shade">날짜가 없는 사진 {undated}장에 넣어요.</p> : null}
            <DateField id="taken" value={taken} onChange={setTaken} />
          </>
        ) : null}

        <fieldset className="mt-7">
          <legend className="mb-2 block font-semibold">사진첩 어디에 둘까요?</legend>
          <div className="flex flex-wrap gap-2">
            {uploadTopics.map((item) => (
              <Choice key={item.id} name="topic" value={item.id} current={topic === item.id} onChange={setTopic}>
                {item.title}
              </Choice>
            ))}
          </div>
        </fieldset>
      </fieldset>

      <p role="alert" className="mt-6 font-semibold empty:hidden">
        {message}
      </p>
      <button type="submit" disabled={Boolean(busy)} className="btn mt-6 w-full disabled:opacity-60">
        {busy || "등록"}
      </button>
    </form>
  );
}
