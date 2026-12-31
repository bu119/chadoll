import Image from "next/image";
import Link from "next/link";
import { photoShape } from "@/components/ui/Photo";
import { ageHref, getAgeGroups } from "@/lib/gallery";

/** 나이별 전체 보기. 지금 나이를 맨 앞에 크게 두고 아기 때로 거슬러 간다. 누르면 그 나이 사진이 모두 나온다. */
export async function AgeCards() {
  const groups = (await getAgeGroups()).toReversed();
  return (
    <ul className="grid grid-cols-2 gap-x-2 gap-y-6 pt-7 md:grid-cols-7 md:gap-x-3.5 md:gap-y-10 md:pt-11">
      {groups.map((group, i) => {
        const now = i === 0;
        const [cover] = group.photos;
        return (
          <li key={group.id} className={now ? "col-span-2 md:row-span-2" : ""}>
            <Link href={ageHref(group)} className="group flex h-full flex-col font-semibold">
              <span className={`relative mb-2 block aspect-[3/4] ${photoShape} ${now ? "md:aspect-auto md:flex-1" : ""}`}>
                <Image
                  src={cover.src}
                  alt=""
                  fill
                  preload={now}
                  sizes={now ? "(min-width: 860px) 30vw, 100vw" : "(min-width: 860px) 14vw, 50vw"}
                  className={`object-cover transition-transform duration-500 ease-soft motion-safe:group-hover:scale-[1.02] ${
                    cover.focus === "top" ? "object-top" : ""
                  }`}
                />
              </span>
              <span className={now ? "text-[28px] leading-snug tracking-[-0.02em]" : "text-xl leading-normal"}>
                {now ? "지금, " : null}
                {group.title}
                <span className="ml-1.5 font-serif text-[17px] font-normal tracking-normal text-shade lining-nums">
                  {group.photos.length}
                  <span className="sr-only">장</span>
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
