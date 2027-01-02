// 차돌이 정보와 사이트 설정을 한 곳에서 관리한다.
import type { DiaryCategory } from "@/content/diary";

export const site = {
  /** 브랜드 이름. 로고·헤더·푸터·메타데이터에 쓴다. */
  name: "CHADOLL",
  /** 홈의 검색 결과·브라우저 탭·공유 미리보기 제목 */
  title: "포메라니안 김차돌, 오늘도 간식 찾는 중",
  tagline: "세상에서 제일 귀여운 간식 사냥꾼",
  description:
    "세상에서 제일 귀여운 간식 사냥꾼, 갈색 포메라니안 차돌이의 사진과 이야기를 모아 둔 집이에요.",
  ogImage: "/images/home/og.jpg",
  /** 해마다 1월 1일 하루만 표지에 띄우는 인사 */
  newYearGreeting: "새해 복 많이 받으세요",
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
  /** 검색 제목의 앞부분 */
  shortSeoName: "포메라니안 김차돌",
  /** 태어난 날짜는 몰라서 연·월만 관리한다. */
  birth: { year: 2014, month: 4 },
  /** 우리 집에 온 날 (YYYY-MM-DD) */
  adoptedOn: "2014-07-24",
  /** 소개 첫 문장. 홈 표지의 "동네에서는 신사로 통해요"와 겹치지 않게 쓴다. */
  personality: "온순하고 의젓한 강아지예요.",
  /** 성격 밑에 붙는 한 줄 */
  temper: "조용히 천천히 다가오는 친구를 좋아해요.",
  likes: ["간식", "산책", "새로운 곳 탐험", "카페에서 쉬기"],
  /** 줄이 넘어가도 되는 자리에서 나눠 적는다. 강아지 대신 견주에게 따지는 신사다. */
  dislikes: ["우당탕탕 뛰면서", "까부는 강아지.", "그럴 땐 견주에게", "한마디 해요."],
} as const;

export type TraitId = "snack" | "eyes" | "adventure" | "cafe" | "cat" | "smart";

export type Trait = {
  id: TraitId;
  title: string;
  /** /about 에 쓰는 이야기. 말이 어색하게 끊기지 않게, 줄이 넘어가도 되는 자리에서 나눠 적는다. */
  text: string[];
};

/** "차돌이는요"에서 사진과 짝지어 보여주는 소개 여섯 가지. 대표 별명인 간식 사냥꾼을 맨 앞에 둔다.
 * 제목은 짧은 별명처럼 쓴다(본문이 "~에요" 말투라 제목과 겹치지 않게). */
export function getTraits(): Trait[] {
  return [
    {
      id: "snack",
      title: "간식 사냥꾼",
      text: ["큰 간식은 그 자리에서 먹지 않고,", "집까지 물고 가서 안전하게 먹어요."],
    },
    {
      id: "eyes",
      title: "아련한 눈빛 공격",
      text: ["아련하게 바라보며", "간식을 얻어내고,", "누나들에게는", "안아 달라고", "눈빛을 발사해요."],
    },
    {
      id: "adventure",
      title: "씩씩한 모험가",
      text: ["새로운 길에서는", "엉덩이를 씰룩씰룩,", "뚱땅뚱땅 걸어요."],
    },
    {
      id: "cafe",
      title: "카페 단골 손님",
      text: ["걷다 힘들면", "한 번이라도 가 본", "카페 앞에 멈춰 서요."],
    },
    {
      id: "cat",
      title: "고양이 같은 도도함",
      text: ["낯선 사람을", "본체만체하다가도,", "간식 앞에서는", "스르르 녹아요."],
    },
    {
      id: "smart",
      title: "척하면 척",
      text: ["\"간식 줄게\"라는 말은", "절대 잊지 않아요."],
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
  { href: "/diaries", label: "일기", enabled: true },
  { href: "/photos", label: "사진", enabled: true },
  { href: "/guestbook", label: "방명록", enabled: true },
];

/** 아직 없는 페이지는 메뉴에 노출하지 않는다. */
export function getNavItems(): NavItem[] {
  return navItems.filter((item) => item.enabled);
}
