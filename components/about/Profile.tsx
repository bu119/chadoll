import { AgeText } from "@/components/home/AgeText";
import { Phrases } from "@/components/ui/Phrases";
import { Photo } from "@/components/ui/Photo";
import { profilePhoto } from "@/lib/gallery";
import { chadol } from "@/lib/site";
import { getTodaySnapshot } from "@/lib/today";

/** 소개 첫머리. 휴대폰은 다른 탭처럼 제목이 먼저 오고 사진, 프로필 순서다. 데스크톱은 왼쪽에 글, 오른쪽에 사진. */
export async function Profile() {
  const { age } = await getTodaySnapshot();
  const [year, month, day] = chadol.adoptedOn.split("-").map(Number);
  const adopted = { year, month, day };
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
    { label: "가족이 된 날", value: `${adopted.year}년 ${adopted.month}월 ${adopted.day}일` },
    { label: "좋아하는 것", value: <Phrases phrases={chadol.likes.map((like, i) => (i < chadol.likes.length - 1 ? `${like},` : like))} /> },
    { label: "싫어하는 것", value: <Phrases phrases={chadol.dislikes} /> },
  ];

  return (
    <section className="wrap grid gap-6 pt-9 md:grid-cols-[6fr_5fr] md:grid-rows-[1fr_auto] md:gap-x-[72px] md:gap-y-11 md:pt-10">
      <Photo
        photo={profilePhoto}
        ratio="4/5"
        preload
        sizes="(min-width: 1376px) 560px, (min-width: 860px) 42vw, 100vw"
        className="max-md:order-2 md:col-start-2 md:row-span-2 md:row-start-1"
      />
      <div className="md:self-end">
        <h1 className="text-[clamp(2.375rem,4.6vw,4rem)] font-bold leading-tight tracking-[-0.03em]">차돌이는요</h1>
        <p className="mt-3.5 max-w-[21em] text-[21px] md:text-2xl md:leading-relaxed">
          <Phrases phrases={[chadol.personality, chadol.temper]} />
        </p>
      </div>
      <dl className="grid grid-cols-[auto_1fr] content-start gap-x-6 gap-y-3 max-md:order-3 md:gap-x-10 md:gap-y-3.5">
        {rows.map((row) => (
          <div key={row.label} className="contents">
            <dt className="text-shade">{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
