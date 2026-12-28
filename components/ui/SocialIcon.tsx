import type { SocialKind } from "@/lib/site";

/** 유튜브·인스타그램 선 아이콘. 두 아이콘의 선 굵기를 맞춘다. */
export function SocialIcon({ kind, className = "size-6" }: { kind: SocialKind; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      {kind === "youtube" ? (
        <>
          <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
          <path d="M10 9.2v5.6l5-2.8z" />
        </>
      ) : (
        <>
          <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
          <circle cx="12" cy="12" r="4" />
          <path d="M17 7h.01" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
