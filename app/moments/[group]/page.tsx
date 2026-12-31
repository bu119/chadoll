import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MomentsView } from "@/components/moments/MomentsView";
import { getGroupShareImage, getSceneGroup, getSceneGroups } from "@/lib/gallery";
import { pageMetadata } from "@/lib/metadata";
import { chadol } from "@/lib/site";

// 주제마다 페이지를 미리 만들어 둔다.
export function generateStaticParams() {
  return getSceneGroups().map((group) => ({ group: group.id }));
}

export async function generateMetadata({ params }: PageProps<"/moments/[group]">): Promise<Metadata> {
  const { group } = await params;
  const info = getSceneGroup(group);
  if (!info) return {};
  return pageMetadata({
    title: `${chadol.shortSeoName}, ${info.seoLine}`,
    absoluteTitle: true,
    description: info.seoDescription,
    path: `/moments/${info.id}`,
    image: getGroupShareImage(info.id),
  });
}

export default async function MomentsGroupPage({ params }: PageProps<"/moments/[group]">) {
  const { group } = await params;
  const info = getSceneGroup(group);
  if (!info) notFound();
  return <MomentsView group={info} />;
}
