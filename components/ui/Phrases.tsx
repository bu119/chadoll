import { Fragment } from "react";

/** 말 묶음으로 나눠 적은 글. 줄은 묶음 사이에서만 넘어가서 말 중간에 끊기지 않는다. */
export function Phrases({ phrases }: { phrases: readonly string[] }) {
  return phrases.map((phrase, i) => (
    <Fragment key={phrase}>
      {i > 0 ? " " : null}
      <span className="inline-block">{phrase}</span>
    </Fragment>
  ));
}
