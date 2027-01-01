import { getReactions } from "@/lib/likes";

/** 화면이 열린 뒤 브라우저가 읽는다. 일기와 사진첩은 미리 만들어 둔 그대로 빠르게 보여준다. 저장은 Server Action 으로 한다. */
export async function GET() {
  const reactions = await getReactions();
  return Response.json(reactions, { headers: { "Cache-Control": "private, no-store" } });
}
