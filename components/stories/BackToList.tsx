"use client";

import { requestListPosition } from "@/components/stories/listPosition";
import { BackLink } from "@/components/ui/BackLink";

/** 일기 한 편 맨 위의 "‹ 일기 목록". 목록에서 보던 자리로 돌아간다. */
export function BackToList() {
  return (
    <BackLink href="/stories" onClick={requestListPosition}>
      일기 목록
    </BackLink>
  );
}
