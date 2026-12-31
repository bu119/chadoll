import type { ReactNode } from "react";

/** 섹션 제목 한 줄: 왼쪽 제목, 오른쪽에 더 보기 링크 */
export function SectionHead({ title, id, children }: { title: ReactNode; id?: string; children?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4">
      <h2 id={id} tabIndex={id ? -1 : undefined} className="outline-none text-[clamp(1.625rem,7.7vw,1.875rem)] md:text-[clamp(1.875rem,3.1vw,2.75rem)] font-bold leading-tight tracking-[-0.03em]">
        {title}
      </h2>
      {children}
    </div>
  );
}
