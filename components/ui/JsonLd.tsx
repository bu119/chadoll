/** 검색엔진에 페이지 정보를 알려 주는 JSON-LD. 화면에는 보이지 않는다. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // "<" 를 바꿔 두어 글 안의 태그가 script 를 끊지 못하게 한다.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
