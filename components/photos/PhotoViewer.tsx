"use client";

import Image from "next/image";
import Link from "next/link";
import {
  createContext,
  use,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { LikeButton } from "@/components/likes/LikeButton";
import { useIsAdminMarked } from "@/components/login/useIsAdminMarked";
import { usePinchZoom } from "@/components/photos/usePinchZoom";
import { photoShape } from "@/components/ui/Photo";
import { getAgeLabel, getMonthLabel } from "@/lib/date";
import type { Photo, PhotoCrop } from "@/lib/gallery";

/** 크게 보는 사진. set 은 넘겨 보는 묶음 이름(주제·나이·일기)이고, diary 는 그 사진이 나온 일기다. */
export type ViewerPhoto = Photo & { set: string; diary?: { slug: string; title: string }; editable?: boolean };

type OpenPhoto = (id: string, button: HTMLElement) => void;
const ViewerContext = createContext<OpenPhoto | null>(null);

const VIEWER_SIZES = "(min-width: 768px) 768px, 100vw";
/** 이만큼 옆으로 밀면 다음 사진으로 넘긴다. */
const SWIPE_DISTANCE = 50;
/** 주소에 붙는 이름: /photos?photo=gallery-44 */
const PARAM = "photo";

const roundButton =
  "press flex size-[52px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-apricot text-paper hover:bg-shade";

function Icon({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

/** 지금 주소의 ?photo= 값 */
function photoInUrl(): string | null {
  return new URLSearchParams(window.location.search).get(PARAM);
}

/** 지금 주소에서 ?photo= 만 바꾼(id 가 없으면 지운) 주소 */
function urlWithPhoto(id: string | null): string {
  const url = new URL(window.location.href);
  if (id) url.searchParams.set(PARAM, id);
  else url.searchParams.delete(PARAM);
  return `${url.pathname}${url.search}${url.hash}`;
}

/**
 * 사진을 크게 보는 창. 안쪽의 PhotoButton 을 누르면 열린다.
 * 넘기기는 photos 순서를 따르되 같은 묶음(set) 안에서만 돈다. 전체 보기에서 카페 사진을 열면 카페 사진만 넘어간다.
 *
 * 휴대폰에서는 두 손가락으로 사진만 확대하고, 두 번 톡톡 누르면 2.5배로 본다. (usePinchZoom)
 *
 * 열 때 방문 기록을 한 칸 남겨서 휴대폰 뒤로가기가 창만 닫게 한다.
 * 어떻게 닫히든(×, Esc, 뒤로가기) 닫힌 뒤 그 한 칸을 정리하므로 기록이 쌓이지 않는다.
 */
export function PhotoViewer({ photos, children }: { photos: ViewerPhoto[]; children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  /** 닫은 뒤 포커스를 돌려줄 사진 버튼 */
  const opener = useRef<HTMLElement | null>(null);
  /** 일기로 옮겨 가려고 닫는 중인지. 이때는 방문 기록을 되돌리지 않는다. */
  const leaving = useRef(false);
  // 아래 effect 들은 처음 한 번만 걸어 두므로 photos 는 ref 로 본다.
  const photosRef = useRef(photos);
  useEffect(() => {
    photosRef.current = photos;
  });

  const current = index === null ? null : photos[index];
  const currentId = current?.id ?? null;
  /** 지금 묶음의 사진들과 그 안의 자리 */
  const peers = current ? photos.filter((item) => item.set === current.set) : [];
  const place = current ? peers.indexOf(current) : -1;
  const at = (step: number) => (place === -1 ? null : peers[(place + step + peers.length) % peers.length]);

  const move = (step: number) => {
    resetZoom();
    const target = at(step);
    if (target) setIndex(photos.indexOf(target));
  };

  // 휴대폰에서 1배일 때 옆으로 밀어 넘기기 (확대 중에는 사진 이동으로만 쓴다)
  const {
    contentRef: zoomRef,
    style: zoomStyle,
    animate: animateZoom,
    isZoomed,
    reset: resetZoom,
    handlers: zoomHandlers,
  } = usePinchZoom({
    aspect: current ? current.width / current.height : 3 / 4,
    onSwipe: (dx, dy) => {
      if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
    },
  });

  const show = (found: number) => {
    resetZoom();
    setIndex(found);
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
  };

  const open: OpenPhoto = (id, button) => {
    const found = photos.findIndex((item) => item.id === id);
    if (found === -1) return;
    opener.current = button;
    window.history.pushState({ [PARAM]: id }, "", urlWithPhoto(id));
    show(found);
  };
  const close = () => dialogRef.current?.close();

  // 링크(?photo=)로 들어오면 그 사진을 연 채로 시작한다.
  // 정적 생성을 지키려고 서버가 아니라 마운트 뒤 브라우저 주소에서 읽는다.
  useEffect(() => {
    const id = photoInUrl();
    if (!id) return;
    const found = photosRef.current.findIndex((item) => item.id === id);
    if (found === -1) {
      // 이 페이지(주제)에 없는 사진이면 열지 않고 주소에서 지운다.
      window.history.replaceState({}, "", urlWithPhoto(null));
      return;
    }
    const state: unknown = window.history.state;
    const alreadyPushed = typeof state === "object" && state !== null && PARAM in state;
    if (!alreadyPushed) {
      // 사진 없는 사진첩 칸을 하나 깔아 두어서 뒤로가기가 창만 닫게 한다.
      window.history.replaceState({}, "", urlWithPhoto(null));
      window.history.pushState({ [PARAM]: id }, "", urlWithPhoto(id));
    }
    const button = document.querySelector<HTMLElement>(`[data-photo-id="${CSS.escape(id)}"]`);
    opener.current = button;
    setIndex(found);
    dialogRef.current?.showModal();
  }, []);

  // 뒤로가기(·앞으로가기)를 따라 창을 닫거나 연다.
  useEffect(() => {
    const onPopState = () => {
      const id = photoInUrl();
      const found = id ? photosRef.current.findIndex((item) => item.id === id) : -1;
      if (found === -1) {
        dialogRef.current?.close();
        return;
      }
      setIndex(found);
      if (!dialogRef.current?.open) dialogRef.current?.showModal();
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // 넘길 때는 기록을 늘리지 않고 주소만 바꾼다.
  useEffect(() => {
    if (!currentId || photoInUrl() === currentId) return;
    window.history.replaceState({ [PARAM]: currentId }, "", urlWithPhoto(currentId));
  }, [currentId]);

  const onClose = () => {
    resetZoom();
    setIndex(null);
    // 일기로 옮겨 갈 때는 기록을 남겨서, 뒤로 가면 보던 사진이 다시 열린다.
    if (leaving.current) {
      leaving.current = false;
      return;
    }
    // ×·Esc 로 닫혔으면 열 때 남긴 한 칸이 그대로 있으니 정리한다.
    // 뒤로가기로 닫혔으면 이미 주소에 photo 가 없다.
    if (photoInUrl()) window.history.back();
    // 휴대폰에서 접혀 있는(보이지 않는) 사진이면 포커스를 옮기지 않는다.
    const button = opener.current;
    opener.current = null;
    if (button && button.offsetParent !== null) button.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  };

  const prev = at(-1);
  const next = at(1);
  /** 일기로 이어지는 사진이 하나라도 있는지. 없으면(일기 한 편 등) 좋아요를 가운데에 둔다. */
  const hasDiary = photos.some((item) => item.diary);
  const marked = useIsAdminMarked();

  return (
    <ViewerContext value={open}>
      {children}

      <dialog
        ref={dialogRef}
        aria-label="사진 크게 보기"
        onClose={onClose}
        onKeyDown={onKeyDown}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink p-0 text-paper backdrop:bg-ink"
      >
        {current ? (
          <div className="flex h-full w-full flex-col">
            <div className="flex items-center justify-between px-4 pt-2 md:px-10 md:pt-4">
              <p className="font-semibold">
                {current.set}
                <span className="ml-2 font-serif font-normal lining-nums tabular-nums text-apricot">
                  {place + 1} / {peers.length}
                </span>
              </p>
              <div className="flex shrink-0 gap-2">
                {/* 보호자가 사진만 올린 것에만 보인다. 좋아요와 떨어뜨려 위쪽에 둔다. */}
                {marked && current.editable ? (
                  <Link
                    href={`/photos/edit/${current.id}`}
                    prefetch={false}
                    aria-label="사진 수정"
                    onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                      leaving.current = true;
                      close();
                    }}
                    className="press inline-flex h-[52px] items-center rounded-full border-[1.5px] border-apricot px-5 font-semibold hover:bg-shade"
                  >
                    수정
                  </Link>
                ) : null}
                <button type="button" onClick={close} aria-label="닫기" className={roundButton}>
                  <Icon d="M6 6l12 12M18 6L6 18" />
                </button>
              </div>
            </div>

            {/* touch-none: 브라우저 화면 확대 대신 사진만 확대·이동한다. */}
            <div
              className={`relative min-h-0 flex-1 touch-none select-none overflow-hidden px-3 py-3 sm:px-8 ${isZoomed ? "cursor-grab active:cursor-grabbing" : ""}`}
              {...zoomHandlers}
            >
              {loadedSrc !== current.src ? (
                <p className="absolute inset-0 flex items-center justify-center text-base text-honey">
                  사진을 불러오는 중이에요
                </p>
              ) : null}
              <div
                ref={zoomRef}
                style={zoomStyle}
                className={`relative mx-auto h-full w-full max-w-3xl ${animateZoom ? "transition-transform duration-200" : ""}`}
              >
                <Image
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes={VIEWER_SIZES}
                  onLoad={() => setLoadedSrc(current.src)}
                  className="object-contain"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 px-4 md:justify-center md:gap-8">
              <button type="button" onClick={() => move(-1)} aria-label="이전 사진" className={roundButton}>
                <Icon d="M15 5l-7 7 7 7" />
              </button>
              <div className="min-w-0 text-center leading-snug md:w-72">
                {current.taken ? (
                  <p aria-live="polite">
                    <span className="block font-semibold">{getMonthLabel(current.taken)}</span>
                    <span className="text-apricot">{getAgeLabel(current.taken)}</span>
                  </p>
                ) : null}
              </div>
              <button type="button" onClick={() => move(1)} aria-label="다음 사진" className={roundButton}>
                <Icon d="M9 5l7 7-7 7" />
              </button>
            </div>

            {/* 좋아요는 늘 같은 자리에 둔다. 일기가 없는 사진에서도 움직이지 않는다. 데스크톱은 위 버튼 줄과 폭을 맞춘다. */}
            <div
              className={`mx-auto flex h-[68px] w-full items-center px-4 pb-2 md:h-[76px] md:w-[456px] md:px-0 md:pb-4 ${hasDiary ? "justify-between" : "justify-center"}`}
            >
              <LikeButton kind="photo" id={current.id} tone="dark" />
              {current.diary ? (
                <Link
                  href={`/diaries/${current.diary.slug}`}
                  onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                    leaving.current = true;
                    close();
                  }}
                  className="inline-flex min-h-12 items-center underline decoration-apricot decoration-2 underline-offset-[7px]"
                >
                  이날의 일기 보기
                </Link>
              ) : null}
            </div>

            {/* 앞뒤 사진을 미리 받아 두면 넘길 때 바로 보인다. */}
            {[prev, next].map((item) =>
              item && item.src !== current.src ? (
                <Image
                  key={`pre-${item.src}`}
                  src={item.src}
                  alt=""
                  width={item.width}
                  height={item.height}
                  sizes={VIEWER_SIZES}
                  loading="eager"
                  className="hidden"
                />
              ) : null,
            )}
          </div>
        ) : null}
      </dialog>
    </ViewerContext>
  );
}

type PhotoButtonProps = {
  photo: Photo;
  sizes: string;
  /** 첫 화면에 보이는 사진만 true */
  preload?: boolean;
  /** 칸 안에서 사진을 당겨 보여줄 때. 크게 열면 원래 사진이 보인다. */
  crop?: PhotoCrop;
  /** 비율·자리 (aspect-*, col-span-* 등). 원본 비율 그대로 둘 때는 aspect-(--ratio) */
  className?: string;
};

/** 누르면 사진을 크게 보여주는 사진. PhotoViewer 안에서만 쓴다. */
export function PhotoButton({ photo, sizes, preload = false, crop, className = "" }: PhotoButtonProps) {
  const open = use(ViewerContext);
  return (
    <button
      type="button"
      data-photo-id={photo.id}
      onClick={(event) => open?.(photo.id, event.currentTarget)}
      aria-label={`${photo.alt} 사진 크게 보기`}
      style={{ "--ratio": photo.width / photo.height } as CSSProperties}
      className={`group relative w-full cursor-zoom-in ${photoShape} ${className}`}
    >
      {/* 마우스를 올리면 틀 안에서 아주 살짝 다가온다. 크게 볼 수 있다는 신호. */}
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        loading={preload ? "eager" : undefined}
        fetchPriority={preload ? "high" : undefined}
        sizes={sizes}
        style={crop ? { transform: `scale(${crop.scale})`, transformOrigin: `${crop.x * 100}% ${crop.y * 100}%` } : undefined}
        className={`${photo.focus === "top" ? "object-cover object-top" : "object-cover"} transition-transform duration-500 ease-soft motion-safe:group-hover:scale-[1.02]`}
      />
    </button>
  );
}
