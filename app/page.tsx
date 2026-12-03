import { AboutPreview } from "@/components/home/AboutPreview";
import { DaysCounter } from "@/components/home/DaysCounter";
import { FeaturedMoments } from "@/components/home/FeaturedMoments";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { getTodaySnapshot } from "@/lib/today";

export const metadata = pageMetadata({ description: site.description, path: "/" });

export default async function HomePage() {
  const { age, daysTogether } = await getTodaySnapshot();

  return (
    <>
      <Hero />
      <Intro />
      <AboutPreview />
      <DaysCounter serverDays={daysTogether} serverAge={age} />
      <FeaturedMoments />
    </>
  );
}
