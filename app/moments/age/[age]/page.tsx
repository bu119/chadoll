import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MomentsView } from "@/components/moments/MomentsView";
import { ageHref, getAgeParams, getAgeShareImage, getMomentsByAge } from "@/lib/gallery";
import { pageMetadata } from "@/lib/metadata";

// 0살부터 사진이 있는 가장 많은 나이까지 주소를 미리 만든다. 합쳐진 묶음(세~다섯 살)은 3·4·5 모두 같은 묶음을 보여준다.
export function generateStaticParams() {
  return getAgeParams().map((age) => ({ age: String(age) }));
}

/** 주소의 나이로 묶음을 찾는다. 숫자가 아니거나 없는 나이면 undefined (→ 404). */
function findGroup(age: string) {
  return /^\d+$/.test(age) ? getMomentsByAge(Number(age)) : undefined;
}

export async function generateMetadata({ params }: PageProps<"/moments/age/[age]">): Promise<Metadata> {
  const { age } = await params;
  const group = findGroup(age);
  if (!group) return {};
  // 합쳐진 묶음은 첫 나이 주소를 대표 주소(canonical)로 둔다.
  return pageMetadata({
    title: `${group.title} 사진`,
    description: `차돌이의 하루하루 중 ${group.title} 무렵 사진만 모아 봤어요.`,
    path: ageHref(group),
    image: getAgeShareImage(group),
  });
}

export default async function MomentsAgePage({ params }: PageProps<"/moments/age/[age]">) {
  const { age } = await params;
  const group = findGroup(age);
  if (!group) notFound();
  return <MomentsView byAge ageGroup={group} />;
}
