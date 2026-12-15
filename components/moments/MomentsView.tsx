import Link from "next/link";
import { CurrentScene } from "@/components/moments/CurrentScene";
import { PhotoViewer } from "@/components/moments/PhotoViewer";
import { SceneSpreads, type SpreadSection } from "@/components/moments/SceneSpreads";
import { Chip } from "@/components/ui/Chip";
import { ChipRow } from "@/components/ui/ChipRow";
import { Kicker } from "@/components/ui/Kicker";
import { MoreLink } from "@/components/ui/MoreLink";
import {
  ageHref,
  getAgeGroups,
  getMoments,
  getNextAgeGroup,
  getNextGroup,
  getSceneGroups,
  getSceneYears,
  type AgeGroup,
  type GroupId,
  type MomentPhoto,
} from "@/lib/gallery";

type MomentsViewProps =
  /** 주제별 보기(기본). group 이 있으면 그 주제의 장면만 보여준다. */
  | { byAge?: false; group?: GroupId }
  /** 나이별 보기. ageGroup 이 있으면 그 나이 묶음만 보여준다. */
  | { byAge: true; ageGroup?: AgeGroup };

type Filter = { href: string; label: string; count: number; current: boolean };

function topicView(group?: GroupId) {
  const groups = getSceneGroups();
  const countOf = (id?: GroupId) => getMoments(id).reduce((sum, scene) => sum + scene.photos.length, 0);
  const title = groups.find((item) => item.id === group)?.title;
  const next = group ? getNextGroup(group) : null;
  return {
    sections: getMoments(group).map<SpreadSection>((scene) => ({ ...scene, years: getSceneYears(scene) })),
    filters: [{ href: "/moments", label: "전체", count: countOf(), current: !group }].concat(
      groups.map((item) => ({
        href: `/moments/${item.id}`,
        label: item.title,
        count: countOf(item.id),
        current: item.id === group,
      })),
    ),
    filterLabel: "사진 주제",
    currentHref: group ? `/moments/${group}` : "/moments",
    description: title
      ? `${title} 사진만 모아 봤어요. 사진을 누르면 크게 볼 수 있어요.`
      : "사진을 누르면 크게 볼 수 있어요. 주제를 고르면 그 사진만 모아 볼 수 있어요.",
    shortDescription: title ? null : "사진을 누르면 크게 볼 수 있어요.",
    next: next ? { href: `/moments/${next.id}`, title: next.title } : null,
  };
}

function ageView(ageGroup?: AgeGroup) {
  const groups = getAgeGroups();
  const next = ageGroup ? getNextAgeGroup(ageGroup.id) : null;
  return {
    sections: (ageGroup ? [ageGroup] : groups).map<SpreadSection>((group) => group),
    filters: [
      {
        href: "/moments/age",
        label: "전체",
        count: groups.reduce((sum, group) => sum + group.photos.length, 0),
        current: !ageGroup,
      },
    ].concat(
      groups.map((group) => ({
        href: ageHref(group),
        label: group.title,
        count: group.photos.length,
        current: group.id === ageGroup?.id,
      })),
    ),
    filterLabel: "사진 나이",
    currentHref: ageGroup ? ageHref(ageGroup) : "/moments/age",
    description: ageGroup
      ? `${ageGroup.title} 사진만 모아 봤어요. 사진을 누르면 크게 볼 수 있어요.`
      : "사진을 누르면 크게 볼 수 있어요. 나이를 고르면 그때 사진만 모아 볼 수 있어요.",
    shortDescription: ageGroup ? null : "사진을 누르면 크게 볼 수 있어요.",
    next: next ? { href: ageHref(next), title: next.title } : null,
  };
}

/**
 * "주제별 | 나이별" 보기 전환. 링크라서 JS 없이도 바뀐다. 보고 있는 쪽은 moss 밑줄.
 * 설명 아래 줄 왼쪽에 둔다. 휴대폰은 설명(없으면 제목) 바로 아래 붙인다(링크 높이 48px 안의 여백이 사이를 띄운다).
 */
function ViewSwitch({ byAge, sub }: { byAge: boolean; sub: boolean }) {
  const items = [
    { href: "/moments", label: "주제별", current: !byAge },
    { href: "/moments/age", label: "나이별", current: byAge },
  ];
  return (
    <nav aria-label="사진 보기 방식" className="md:mt-5">
      <ul className="-ml-3 flex items-center">
        {items.map((item, i) => (
          <li key={item.href} className="flex items-center">
            {i > 0 ? (
              <span aria-hidden="true" className="text-shade">
                |
              </span>
            ) : null}
            <Link
              href={item.href}
              aria-current={item.current ? (sub ? "true" : "page") : undefined}
              className={`inline-flex min-h-12 min-w-12 items-center justify-center px-3 text-lg decoration-moss decoration-2 underline-offset-[7px] ${
                item.current ? "font-semibold text-ink underline" : "text-shade hover:text-ink hover:underline"
              }`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * 사진첩 페이지 본문. 주제별(기본)과 나이별 두 가지 보기가 있고, 위쪽 "주제별 | 나이별"로 바꾼다.
 * 주제별은 장면, 나이별은 나이 묶음을 펼침면으로 놓는다. 제목 옆 찍은 해는 여기서 계산해 넘긴다.
 * 주제·나이 페이지 끝에는 다음 주제·나이로 가는 링크를 둔다(마지막 다음은 처음).
 * 칩 줄은 내려도 위에 붙어 있다(휴대폰은 화면 맨 위, 데스크톱은 헤더 아래). 바탕이 paper 라 뒤 사진이 비치지 않는다.
 * 장면이 여럿인 주제별 보기는 칩 줄 아래에 지금 장면 줄(CurrentScene)을 붙인다.
 */
export function MomentsView(props: MomentsViewProps) {
  const view = props.byAge ? ageView(props.ageGroup) : topicView(props.group);
  const sub = props.byAge ? Boolean(props.ageGroup) : Boolean(props.group);
  // 장면이 여럿인 주제별 보기에만 "지금 장면" 줄을 둔다. 나이별은 칩이 곧 묶음 이름이라 두지 않는다.
  const sceneBar = !props.byAge && view.sections.length > 1;
  const photos: MomentPhoto[] = view.sections.flatMap((section) =>
    section.photos.map((item) => ({ ...item, scene: section.title })),
  );

  return (
    <div className="px-5 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-16">
      <div className="mx-auto max-w-6xl">
        <Kicker className="mb-4">MOMENTS</Kicker>
        <h1 className="text-4xl font-bold leading-tight tracking-[-0.02em] text-ink sm:text-5xl">차돌이의 하루하루</h1>
        {/* 휴대폰은 사진이 빨리 보이게 주제·나이 페이지에는 설명을 두지 않고(고른 칩이 같은 말이다),
            전체 보기에만 누르면 크게 볼 수 있다는 한 줄을 남긴다. 보기 전환은 그 바로 아래(없으면 제목 아래)에 붙인다. */}
        <div className={`${view.shortDescription ? "" : "mt-1 "}md:mt-3`}>
          {view.shortDescription ? (
            <p className="max-w-2xl break-keep text-shade">
              <span className="md:hidden">{view.shortDescription}</span>
              <span className="hidden md:inline">{view.description}</span>
            </p>
          ) : (
            <p className="hidden max-w-2xl break-keep text-shade md:block">{view.description}</p>
          )}
          <ViewSwitch byAge={Boolean(props.byAge)} sub={sub} />
        </div>
      </div>

      <nav
        aria-label={view.filterLabel}
        className="sticky top-0 z-30 -mx-5 mt-0 border-b border-apricot bg-paper py-2 sm:-mx-8 md:py-3 md:mt-4 md:top-[var(--header-h)]"
      >
        <ChipRow current={view.currentHref} className="mx-auto max-w-6xl px-5 sm:px-8 md:box-content md:px-8">
          {view.filters.map((filter: Filter) => (
            <li key={filter.href} className="shrink-0">
              <Chip href={filter.href} label={filter.label} count={filter.count} current={filter.current} />
            </li>
          ))}
        </ChipRow>
        {sceneBar ? (
          <CurrentScene
            scenes={view.sections.map(({ id, title, years }) => ({ id, title, years }))}
          />
        ) : null}
      </nav>

      <div className="mx-auto max-w-6xl">
        {/* 사진 수는 칩에 보이므로, 주제·나이를 바꿀 때 화면 읽기 프로그램에만 알린다. */}
        <p className="sr-only" aria-live="polite">
          사진 {photos.length}장
        </p>

        {/* 보이는 장면으로 바로 가기. 장면이 하나뿐이면 두지 않는다.
            나이별은 묶음 이름이 칩과 같아 겹쳐 보이므로 두지 않는다.
            휴대폰은 옆으로 넘기는 줄이 칩 줄 하나만 되게 두지 않는다(지금 장면 줄이 대신한다). 데스크톱은 여러 줄. */}
        {!props.byAge && view.sections.length > 1 ? (
          <nav aria-label="장면 바로가기" className="mt-4 hidden md:block">
            <ul className="-ml-3 flex flex-wrap">
              {view.sections.map((section) => (
                <li key={section.id} className="shrink-0">
                  <a
                    href={`#${section.id}`}
                    className="inline-flex min-h-12 min-w-12 items-center justify-center whitespace-nowrap px-3 text-lg text-shade decoration-moss decoration-2 underline-offset-[7px] hover:text-ink hover:underline"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <div className="mt-6 sm:mt-16">
          <PhotoViewer photos={photos}>
            <SceneSpreads scenes={view.sections} sceneBar={sceneBar} />
          </PhotoViewer>
        </div>

        {view.next ? (
          <div className="mt-20 border-t border-apricot pt-8 sm:mt-28">
            <MoreLink href={view.next.href}>{`다음은 ${view.next.title} 사진이에요`}</MoreLink>
          </div>
        ) : null}
      </div>
    </div>
  );
}
