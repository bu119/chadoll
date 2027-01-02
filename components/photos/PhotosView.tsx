import Link from "next/link";
import { AdminLink } from "@/components/login/AdminLink";
import { AgeCards } from "@/components/photos/AgeCards";
import { PhotoGrid } from "@/components/photos/PhotoGrid";
import { PhotoViewer, type ViewerPhoto } from "@/components/photos/PhotoViewer";
import { TopicPreview } from "@/components/photos/TopicPreview";
import { Chip } from "@/components/ui/Chip";
import { ChipRow } from "@/components/ui/ChipRow";
import { PageTitle } from "@/components/ui/PageTitle";
import { ToTop } from "@/components/ui/ToTop";
import { getDiariesByPhoto } from "@/lib/diary";
import {
  ageHref,
  getAgeGroups,
  getNextAgeGroup,
  getNextGroup,
  getPhotoCount,
  getSceneGroups,
  isFilePhoto,
  type AgeGroup,
  type Photo,
  type SceneGroup,
} from "@/lib/gallery";

type PhotosViewProps =
  /** 주제별 보기(기본). group 이 있으면 그 주제의 사진을 모두 보여준다. */
  | { byAge?: false; group?: SceneGroup }
  /** 나이별 보기. ageGroup 이 있으면 그 나이 묶음의 사진을 모두 보여준다. */
  | { byAge: true; ageGroup?: AgeGroup };

type ChipItem = { href: string; label: string; count?: number };

async function chipsOf(byAge: boolean): Promise<ChipItem[]> {
  if (byAge) {
    return [
      { href: "/photos/age", label: "전체" },
      ...(await getAgeGroups())
        .toReversed()
        .map((group) => ({ href: ageHref(group), label: group.title })),
    ];
  }
  return [
    { href: "/photos", label: "전체", count: await getPhotoCount() },
    ...(await getSceneGroups()).map((group) => ({ href: `/photos/${group.id}`, label: group.title, count: group.photos.length })),
  ];
}

/** "주제별 | 나이별" 보기 전환. 링크라서 JS 없이도 바뀐다. */
function ViewSwitch({ byAge }: { byAge: boolean }) {
  const items = [
    { href: "/photos", label: "주제별", current: !byAge },
    { href: "/photos/age", label: "나이별", current: byAge },
  ];
  return (
    <ul aria-label="사진 보기 방식" className="inline-flex gap-1 rounded-full bg-honey p-1">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            scroll={false}
            aria-current={item.current ? "true" : undefined}
            className={`press inline-flex min-h-12 items-center rounded-full px-6 font-semibold ${
              item.current ? "bg-paper" : "text-shade hover:text-ink"
            }`}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * 사진첩 본문. 주제별(기본)과 나이별 두 가지 보기가 있다.
 * 전체는 주제마다 대표 사진 몇 장(TopicPreview)이나 나이 카드(AgeCards)만, 하나를 고르면 그 사진을 모두(PhotoGrid) 보여준다.
 * 칩 줄은 내려도 화면 맨 위에 붙어 있다. 바탕이 paper 라 뒤 사진이 비치지 않는다.
 */
export async function PhotosView(props: PhotosViewProps) {
  const diaries = await getDiariesByPhoto();
  const toViewer = (set: string, photos: Photo[]): ViewerPhoto[] =>
    photos.map((photo) => {
      const diary = diaries.get(photo.id);
      return { ...photo, set, diary, editable: !diary && !isFilePhoto(photo) };
    });

  const byAge = Boolean(props.byAge);
  const group = props.byAge ? undefined : props.group;
  const ageGroup = props.byAge ? props.ageGroup : undefined;
  const chosen = group ?? ageGroup;
  const currentHref = group ? `/photos/${group.id}` : ageGroup ? ageHref(ageGroup) : byAge ? "/photos/age" : "/photos";

  const nextGroup = group ? await getNextGroup(group.id) : null;
  const nextAge = ageGroup ? await getNextAgeGroup(ageGroup.id) : null;
  const next = nextGroup
    ? { href: `/photos/${nextGroup.id}`, title: nextGroup.title }
    : nextAge
      ? { href: ageHref(nextAge), title: nextAge.title }
      : null;

  const groups = await getSceneGroups();
  const chips = await chipsOf(byAge);
  const count = await getPhotoCount();

  return (
    <div className="wrap">
      <div>
        <PageTitle title="차돌이의 순간들">사진 {count}장을 모았어요. 누르면 크게 보여요.</PageTitle>
        <div className="flex items-center justify-between gap-3">
          <ViewSwitch byAge={byAge} />
          <AdminLink href="/photos/new">사진 올리기</AdminLink>
        </div>
      </div>

      <nav
        aria-label={byAge ? "사진 나이" : "사진 주제"}
        className="sticky top-0 z-30 -mx-5 mt-1 bg-paper py-3 md:-mx-10 md:mt-2"
      >
        <ChipRow current={currentHref} className="px-5 py-1 md:px-10">
          {chips.map((chip) => (
            <li key={chip.href} className="shrink-0">
              <Chip {...chip} current={chip.href === currentHref} />
            </li>
          ))}
        </ChipRow>
      </nav>

      {chosen ? (
        <PhotoViewer photos={toViewer(chosen.title, chosen.photos)}>
          <PhotoGrid title={chosen.title} sections={group ? group.scenes : ageGroup ? [ageGroup] : []} />
        </PhotoViewer>
      ) : byAge ? (
        <AgeCards />
      ) : (
        <PhotoViewer photos={groups.flatMap((item) => toViewer(item.title, item.photos))}>
          {groups.map((item, i) => (
            <TopicPreview key={item.id} group={item} first={i === 0} />
          ))}
        </PhotoViewer>
      )}

      {next ? (
        <Link href={next.href} className="btn-line mt-11 md:mt-16">
          다음은 {next.title} 사진
        </Link>
      ) : null}
      <ToTop />
    </div>
  );
}
