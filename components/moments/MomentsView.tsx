import { PhotoViewer } from "@/components/moments/PhotoViewer";
import { SceneSpreads } from "@/components/moments/SceneSpreads";
import { Chip } from "@/components/ui/Chip";
import { ChipRow } from "@/components/ui/ChipRow";
import { Kicker } from "@/components/ui/Kicker";
import { MoreLink } from "@/components/ui/MoreLink";
import {
  getMoments,
  getNextGroup,
  getSceneGroups,
  getSceneYears,
  toMomentPhotos,
  type GroupId,
  type SceneId,
} from "@/lib/gallery";

/**
 * 사진첩 페이지 본문. group 이 있으면 그 주제의 장면만 보여준다.
 * 장면 제목 옆 찍은 해는 여기서 계산해 넘긴다. 주제 페이지 끝에는 다음 주제로 가는 링크를 둔다.
 * 주제 칩 줄은 내려도 위에 붙어 있다(휴대폰은 화면 맨 위, 데스크톱은 헤더 아래). 바탕이 paper 라 뒤 사진이 비치지 않는다.
 */
export function MomentsView({ group }: { group?: GroupId }) {
  const scenes = getMoments(group);
  const photos = toMomentPhotos(scenes);
  const groups = getSceneGroups();
  const groupTitle = groups.find((item) => item.id === group)?.title;
  const countOf = (id?: GroupId) => toMomentPhotos(getMoments(id)).length;
  const filters = [{ href: "/moments", label: "전체", count: countOf(), current: !group }].concat(
    groups.map((item) => ({
      href: `/moments/${item.id}`,
      label: item.title,
      count: countOf(item.id),
      current: item.id === group,
    })),
  );
  const currentHref = group ? `/moments/${group}` : "/moments";
  const years: Partial<Record<SceneId, string>> = {};
  for (const scene of scenes) {
    const range = getSceneYears(scene);
    if (range) years[scene.id] = range;
  }
  // 주제 페이지 끝에서 다음 주제로 이어 보기. 마지막 주제 다음은 첫 주제.
  const next = group ? getNextGroup(group) : null;

  return (
    <div className="px-5 pb-20 pt-12 sm:px-8 sm:pb-28 sm:pt-16">
      <div className="mx-auto max-w-6xl">
        <Kicker className="mb-4">MOMENTS</Kicker>
        <h1 className="text-4xl font-bold leading-tight tracking-[-0.02em] text-ink sm:text-5xl">차돌이 사진첩</h1>
        <p className="mt-3 max-w-2xl break-keep text-shade">
          {groupTitle
            ? `${groupTitle} 사진만 모아 봤어요. 사진을 누르면 크게 볼 수 있어요.`
            : "사진을 누르면 크게 볼 수 있어요. 주제를 고르면 그 사진만 모아 볼 수 있어요."}
        </p>
      </div>

      <nav
        aria-label="사진 주제"
        className="sticky top-0 z-30 -mx-5 mt-6 border-b border-apricot bg-paper py-3 sm:-mx-8 md:top-[var(--header-h)]"
      >
        <ChipRow current={currentHref} className="mx-auto max-w-6xl px-5 sm:px-8 md:box-content md:px-8">
          {filters.map((filter) => (
            <li key={filter.href} className="shrink-0">
              <Chip href={filter.href} label={filter.label} count={filter.count} current={filter.current} />
            </li>
          ))}
        </ChipRow>
      </nav>

      <div className="mx-auto max-w-6xl">
        {/* 사진 수는 주제 버튼에 보이므로, 주제를 바꿀 때 화면 읽기 프로그램에만 알린다. */}
        <p className="sr-only" aria-live="polite">
          사진 {photos.length}장
        </p>

        {/* 고른 주제의 장면으로 바로 가기. 장면이 하나뿐이면 두지 않는다. */}
        {scenes.length > 1 ? (
          <nav aria-label="장면 바로가기" className="mt-4">
            <ul className="-ml-3 flex flex-wrap">
              {scenes.map((scene) => (
                <li key={scene.id}>
                  <a
                    href={`#${scene.id}`}
                    className="inline-flex min-h-12 min-w-12 items-center justify-center px-3 text-lg text-shade decoration-moss decoration-2 underline-offset-[7px] hover:text-ink hover:underline"
                  >
                    {scene.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <div className="mt-12 sm:mt-16">
          <PhotoViewer photos={photos}>
            <SceneSpreads scenes={scenes} years={years} />
          </PhotoViewer>
        </div>

        {next ? (
          <div className="mt-20 border-t border-apricot pt-8 sm:mt-28">
            <MoreLink href={`/moments/${next.id}`}>{`다음은 ${next.title} 사진이에요`}</MoreLink>
          </div>
        ) : null}
      </div>
    </div>
  );
}
