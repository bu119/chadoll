// 차돌이 정보와 사이트 설정을 한 곳에서 관리한다.
import type { DiaryCategory } from "@/content/diary";

export const site = {
  /** 브랜드 이름. 로고·헤더·푸터·메타데이터에 쓴다. */
  name: "CHADOLL",
  /** 브랜드 서브타이틀. 표지에만 쓴다. */
  subtitle: "A Fluffy Little Gentleman.",
  title: "CHADOLL — A Fluffy Little Gentleman.",
  tagline: "세상에서 제일 귀여운 간식 사냥꾼",
  description:
    "세상에서 제일 귀여운 간식 사냥꾼, 갈색 포메라니안 차돌이의 사진과 이야기를 모아 둔 집이에요.",
  ogImage: "/images/home/og.jpg",
} as const;

/** 사이트 주소. 메타데이터·sitemap 에서 쓴다. */
export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const chadol = {
  name: "차돌이",
  /** 성까지 붙인 정식 이름 */
  fullName: "김차돌",
  /** 견종. 털색은 사진으로 보이므로 붙이지 않는다. */
  breedName: "포메라니안",
  /** 태어난 날짜는 몰라서 연·월만 관리한다. */
  birth: { year: 2014, month: 4 },
  /** 우리 집에 온 날 (YYYY-MM-DD) */
  adoptedOn: "2014-07-24",
  nicknames: ["간식 사냥꾼", "선비", "신사"],
  personality: "늘 의젓하고 점잖아서 동네에서는 '신사'로 통해요.",
  /** 성격 밑에 붙는 한 줄 */
  temper: "조용히, 천천히 다가오는 친구를 좋아해요.",
  likes: ["간식", "산책", "새로운 곳 탐험", "카페에서 쉬기"],
  dislikes: ["눈앞에서 뛰어다니는 강아지"],
  /** 싫어하는 것 옆에 작게 붙는 말. 강아지 대신 견주에게 따지는 신사다. */
  dislikesNote: "시끄럽게 굴면 견주에게 한마디 해요",
} as const;

export type TraitId = "snack" | "adventure" | "cafe" | "cat" | "smart";

export type Trait = {
  id: TraitId;
  title: string;
  /** /about 에 쓰는 이야기 */
  text: string;
  /** 이 모습이 잘 드러난 일기(slug) */
  diary: string;
};

/** "차돌이는요"에서 사진과 짝지어 보여주는 소개 다섯 가지. 대표 별명인 간식 사냥꾼을 맨 앞에 둔다.
 * 제목은 짧은 별명처럼 쓴다(본문이 "~에요" 말투라 제목과 겹치지 않게). */
export function getTraits(): Trait[] {
  return [
    {
      id: "snack",
      title: "간식 사냥꾼",
      text: "큰 간식을 받으면 그 자리에서 먹지 않고, 집까지 물고 가서 안전하게 먹어요.",
      diary: "bone-on-the-road",
    },
    {
      id: "adventure",
      title: "씩씩한 모험가",
      text: "처음 가 보는 길일수록 발걸음이 가벼워져요.",
      diary: "life-vest-swim",
    },
    {
      id: "cafe",
      title: "카페 단골 손님",
      text: "모험만큼 카페에서 느긋하게 쉬는 시간도 좋아해요.",
      diary: "counter-nap",
    },
    {
      id: "cat",
      title: "고양이 같은 도도함",
      text: "낯선 사람에겐 눈길도 잘 안 줘요. 그래도 간식 앞에선 금방 마음을 열어요.",
      diary: "red-ribbon",
    },
    {
      id: "smart",
      title: "척하면 척",
      text: "말을 걸면 눈을 빤히 보며 고개를 갸우뚱해요. \"다음에 간식 줄게\"라는 말은 절대 잊지 않아요.",
      diary: "sit-under-trees",
    },
  ];
}

export type SocialKind = "youtube" | "instagram";

export type SocialLink = {
  id: string;
  kind: SocialKind;
  /** 화면에 보이는 이름 */
  label: string;
  href: string;
};

const socialLinks: SocialLink[] = [
  {
    id: "youtube",
    kind: "youtube",
    label: "유튜브",
    href: "https://www.youtube.com/@Imchadoll",
  },
  {
    id: "instagram-daily",
    kind: "instagram",
    label: "인스타 일상",
    href: "https://www.instagram.com/ch.adorable/",
  },
  {
    id: "instagram-walk",
    kind: "instagram",
    label: "인스타 산책",
    href: "https://www.instagram.com/imchadoll/",
  },
];

/** 일기 분류에 맞는 인스타그램. 산책은 산책 계정, 나머지는 일상 계정이다. */
export function getInstagramFor(category: DiaryCategory): SocialLink | undefined {
  const id = category === "산책" ? "instagram-walk" : "instagram-daily";
  return getSocialLinks().find((link) => link.id === id);
}

/** 주소가 비어 있는 SNS는 화면에 보여주지 않는다. */
export function getSocialLinks(): SocialLink[] {
  return socialLinks.filter((link) => link.href.trim() !== "");
}

export type NavItem = {
  href: string;
  label: string;
  /** 페이지가 준비되면 true로 바꾼다. */
  enabled: boolean;
};

/** 메뉴. 홈은 로고가 대신한다. */
const navItems: NavItem[] = [
  { href: "/about", label: "소개", enabled: true },
  { href: "/stories", label: "일기", enabled: true },
  { href: "/moments", label: "사진", enabled: true },
  { href: "/guestbook", label: "방명록", enabled: false },
];

/** 아직 없는 페이지는 메뉴에 노출하지 않는다. */
export function getNavItems(): NavItem[] {
  return navItems.filter((item) => item.enabled);
}
