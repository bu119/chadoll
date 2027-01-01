import { revalidateTag } from "next/cache";
import { GuestError } from "@/lib/guest";
import { getReactions, setLike } from "@/lib/likes";

/** 화면이 열린 뒤 브라우저가 읽는다. 일기와 사진첩은 미리 만들어 둔 그대로 빠르게 보여준다. */
export async function GET() {
  const reactions = await getReactions();
  return Response.json(reactions, { headers: { "Cache-Control": "private, no-store" } });
}

/**
 * 좋아요를 누르거나 취소한다. 실패하면 버튼에 잠깐 보여 줄 짧은 말을 돌려준다.
 * Server Action 은 저장한 뒤 화면을 새로 그리며 맨 위로 올려서, 사진을 닫으면 보던 자리를 잃는다. 그래서 좋아요만 여기서 저장한다.
 */
export async function PUT(request: Request) {
  // 다른 사이트는 이 형식으로 보낼 수 없다.
  if (!request.headers.get("content-type")?.startsWith("application/json")) return new Response(null, { status: 415 });
  const input: unknown = await request.json().catch(() => null);
  const { kind, id, on } = (input ?? {}) as Record<string, unknown>;
  if ((kind !== "diary" && kind !== "photo") || typeof id !== "string" || typeof on !== "boolean") {
    return new Response(null, { status: 400 });
  }
  try {
    // 바뀐 때만 좋아요 수를 새로 읽는다.
    if (await setLike(kind, id, on)) revalidateTag("likes", { expire: 0 });
  } catch (error) {
    if (error instanceof GuestError) return Response.json({ message: error.message }, { status: 429 });
    console.error(error);
    return Response.json({ message: "다시 눌러 주세요" }, { status: 500 });
  }
  return new Response(null, { status: 204 });
}
