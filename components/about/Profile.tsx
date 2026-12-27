import { AgeText } from "@/components/home/AgeText";
import { Photo } from "@/components/ui/Photo";
import { profilePhoto } from "@/lib/gallery";
import { chadol } from "@/lib/site";
import { getTodaySnapshot } from "@/lib/today";

/** 소개 첫머리: 사진, 성격 한 단락, 프로필 */
export async function Profile() {
  const { age } = await getTodaySnapshot();
  const rows = [
    { label: "이름", value: chadol.fullName },
    { label: "견종", value: chadol.breedName },
    {
      label: "나이",
      value: (
        <>
          <AgeText serverAge={age} />살, {chadol.birth.year}년 {chadol.birth.month}월생
        </>
      ),
    },
    { label: "별명", value: chadol.nicknames.join(", ") },
    { label: "좋아하는 것", value: chadol.likes.join(", ") },
    { label: "싫어하는 것", value: `${chadol.dislikes.join(", ")}. ${chadol.dislikesNote}` },
  ];

  return (
    <section className="wrap grid gap-6 pt-6 md:grid-cols-[6fr_5fr] md:items-end md:gap-[72px] md:pt-10">
      <Photo
        photo={profilePhoto}
        ratio="4/5"
        preload
        sizes="(min-width: 1376px) 560px, (min-width: 860px) 42vw, 100vw"
        className="md:order-2"
      />
      <div>
        <h1 className="text-[clamp(2.375rem,4.6vw,4rem)] font-bold leading-tight tracking-[-0.03em]">차돌이는요</h1>
        <p className="mt-3.5 max-w-[21em] text-[21px] md:text-2xl md:leading-relaxed">
          {chadol.personality} {chadol.temper}
        </p>
        <dl className="mt-7 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 md:mt-11 md:gap-x-10 md:gap-y-3.5">
          {rows.map((row) => (
            <div key={row.label} className="contents">
              <dt className="text-shade">{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
