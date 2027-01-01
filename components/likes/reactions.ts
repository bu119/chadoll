"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { LikeKind, Reactions } from "@/lib/likes-options";

// 좋아요 수와 이 기기에서 누른 것을 브라우저에 한 번만 읽어 두고, 일기와 사진 크게 보기가 함께 쓴다.

/** 읽은 지 이만큼 지났으면 다시 읽는다. (ms) */
const FRESH = 60_000;

const empty: Reactions = { counts: {}, liked: [], comments: [] };
let state = empty;
let loadedAt = 0;
let loading: Promise<void> | null = null;
/** 누를 때마다 커진다. 읽는 사이에 눌렀으면 그 답은 옛것이라 버린다. */
let version = 0;
const listeners = new Set<() => void>();

function set(next: Reactions) {
  state = next;
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

async function read() {
  for (;;) {
    const started = version;
    const response = await fetch("/api/reactions");
    if (!response.ok) return;
    const next: Reactions = await response.json();
    if (started === version && sending.size === 0) {
      loadedAt = Date.now();
      set(next);
      return;
    }
    await Promise.all(sending.values());
  }
}

/** 읽지 못하면 수 없이 버튼만 보인다. */
export function loadReactions(force = false): Promise<void> {
  if (!force && Date.now() - loadedAt < FRESH) return Promise.resolve();
  if (force) version += 1;
  loading ??= read()
    .catch(() => undefined)
    .finally(() => {
      loading = null;
    });
  return loading;
}

export function useReactions(): Reactions {
  useEffect(() => {
    void loadReactions();
  }, []);
  return useSyncExternalStore(subscribe, () => state, () => empty);
}

export const likeKey = (kind: LikeKind, id: string) => `${kind}:${id}`;

function show(key: string, on: boolean) {
  if (state.liked.includes(key) === on) return;
  version += 1;
  set({
    ...state,
    counts: { ...state.counts, [key]: Math.max(0, (state.counts[key] ?? 0) + (on ? 1 : -1)) },
    liked: on ? [...state.liked, key] : state.liked.filter((item) => item !== key),
  });
}

const RETRY = "다시 눌러 주세요";

/** 저장하지 못했으면 버튼에 보여 줄 말을 돌려준다. */
async function save(kind: LikeKind, id: string, on: boolean): Promise<string | null> {
  try {
    const response = await fetch("/api/reactions", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, id, on }),
      // 누르자마자 다른 화면으로 가도 저장은 마친다.
      keepalive: true,
    });
    if (response.ok) return null;
    const { message }: { message?: string } = await response.json().catch(() => ({}));
    return message ?? RETRY;
  } catch {
    return RETRY;
  }
}

/** 저장하는 중인 좋아요 */
const sending = new Map<string, Promise<string | null>>();

/** 화면부터 바꾸고, 마지막으로 누른 대로 저장한다. 저장하지 못했으면 되돌리고 이유를 돌려준다. */
export function toggleLike(kind: LikeKind, id: string): Promise<string | null> {
  const key = likeKey(kind, id);
  show(key, !state.liked.includes(key));
  const busy = sending.get(key);
  if (busy) return busy;

  const work = (async () => {
    let saved = !state.liked.includes(key);
    while (state.liked.includes(key) !== saved) {
      const on = !saved;
      const message = await save(kind, id, on);
      if (message) {
        show(key, saved);
        return message;
      }
      saved = on;
    }
    return null;
  })().finally(() => {
    sending.delete(key);
  });
  sending.set(key, work);
  return work;
}
