import type { ReactNode } from "react";

/** 일기·사진 페이지 맨 위 제목과 설명 한 줄 */
export function PageTitle({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="pb-6 pt-9 md:pb-10 md:pt-14">
      <h1 className="text-[clamp(2.375rem,4.6vw,4rem)] font-bold leading-tight tracking-[-0.03em]">{title}</h1>
      <p className="mt-2.5 text-[19px] text-shade md:text-xl">{children}</p>
    </div>
  );
}
