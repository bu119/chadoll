# CHADOLL (차돌이 홈페이지)

우리 강아지 차돌이의 사진·일상·추억을 모은 작은 라이프스타일 매거진.
`chadoll` = 차돌 + doll(인형), "인형 같은 차돌이".

- 브랜드명: **CHADOLL** ("차돌이네"는 쓰지 않는다). 서브타이틀: **A Fluffy Little Gentleman.**
- 서브타이틀은 표지(Hero)와 푸터 두 곳에만 쓴다. 이름·문구는 `lib/site.ts`의 `site`에서 관리한다.

> 세상에서 제일 귀여운 간식 사냥꾼, 차돌이를 소개합니다 🍖✨

## 차돌이 정보

- 갈색 포메라니안, 2014년 4월생 (일자 모름)
- 우리 집 온 날: 2014년 7월 24일 (생후 3개월)
- 정식 이름: 김차돌
- 별명: 간식 사냥꾼, 선비, 신사 (온순하고 산책을 잘해서 동네 어머니들 사이에서 "선비", "신사")
- 좋아하는 것: 간식, 산책, 새로운 곳으로 떠나는 모험, 카페에서 쉬기, 조용하고 천천히 다가오는 친구
- 고양이 같은 매력이 있는 강아지. 마음의 문을 여는 제일 빠른 방법은 간식
- 싫어하는 것: 소란스러운 것. 눈앞에서 뛰어다니거나 설치는 강아지를 싫어하고(뛰지 말라고 한다), 시끄럽거나 피해를 주면 그 강아지의 견주에게 한마디 한다
- 말을 잘 알아들어서 똑똑하다는 칭찬을 자주 듣는다
- 정보는 `lib/site.ts` 한 곳에서 관리한다. 나이와 함께한 일수는 하드코딩하지 않고 오늘 날짜로 계산한다.

## 기술 스택

- Next.js 최신 (App Router) + TypeScript + Tailwind CSS, 이미지는 `next/image`
- Vercel 배포: `main`은 운영, 그 외 브랜치는 Preview 배포
- npm: `npm run dev` / `npm run build` / `npm run lint`

## 아키텍처 원칙

1. 기본은 Server Component. 클릭·상태·브라우저 API가 필요한 부분만 작게 `"use client"`로 분리한다.
2. 가능한 페이지는 정적으로 생성한다.
3. **데이터 접근은 `lib/`의 함수로만 한다.** 화면은 데이터가 마크다운인지 DB인지 몰라야 한다.
   나중에 DB로 바꿀 때 `lib/` 안의 구현만 교체한다.
4. 데이터 저장·수정은 Server Actions로 한다 (별도 API 서버를 만들지 않는다).
5. 작은 개인 사이트이므로 FSD 같은 복잡한 구조는 쓰지 않는다.

## 폴더 구조

```
app/
  layout.tsx          공통 메뉴 · 푸터 · 글꼴 · 기본 메타데이터
  page.tsx            HOME: 표지, 인사, 소개 요약, 함께한 날, 대표 사진
  about/              ABOUT: 차돌이 소개 전체, 솜뭉치에서 신사로(해마다 한 장)
  moments/            MOMENTS: 사진첩 전체, [group] 주제별 사진
  stories/            STORIES: 차돌이 일기 (목록, [slug] 상세) — 2단계
  friends/            차돌이의 친구들 (목록, [slug] 상세)
  guestbook/          방명록
  sitemap.ts robots.ts
components/
  ui/                 공통 조각 (Photo, Section, Kicker, Wordmark, MoreLink, LeashLine, BackToTop, Chip ...)
  layout/             Header, NavLinks, Footer, SocialLinks
  home/ about/ moments/ stories/ friends/   페이지 전용 컴포넌트
content/
  friends.ts          친구 목록 데이터
lib/
  site.ts             브랜드, 차돌이 정보, 메뉴, SNS 링크
  gallery.ts          사진 데이터, 장면, 주제(sceneGroups), getMoments(group), getSceneGroups(), getFeaturedPhotos()
  metadata.ts         페이지 메타데이터(pageMetadata)
  date.ts             나이 · 함께한 일수 계산
  diary.ts            getDiaries(), getDiary(slug)  (DB에서 읽기)
  friends.ts          getFriends(), getFriend(slug)
public/images/        home/ diary/ friends/
```

## 페이지별 규칙

### 메뉴
- 영문 메뉴 + 한글 보조(휴대폰에서만 보인다): HOME 홈 · ABOUT 소개 · MOMENTS 사진 · STORIES 이야기 (`lib/site.ts`의 navItems)
- 준비된 페이지만 메뉴에 연다(`enabled`). STORIES는 일기 기록이 생기면 연다.

### 사진첩 (`/moments`)
- 장면(봄·가을·카페 …)은 제목과 메모를 가진 펼침면 단위다. 장면마다 놓는 방식은 `components/moments/SceneSpreads.tsx`의 `spreadOf`에서 정하고, 이웃한 장면끼리 다르게 한다.
- 사진은 장면 하나에, 장면은 주제 하나에만 속한다. 주제는 `lib/gallery.ts`의 `sceneGroups`에서 정하고, 사진첩 장면도 이 순서대로 놓는다: 아기 차돌(솜뭉치 시절·한 살·두 살) · 사계절(봄·여름·가을·겨울) · 산책(산책길·비 오는 날) · 소풍 · 카페 · 간식 사냥꾼 · 친구들 · 더 가까이.
- 두 살까지(찍은 달 2017-03까지) 사진은 아기 차돌의 나이별 장면(솜뭉치 시절 · 한 살 · 두 살)에 둔다. 나이는 찍은 달로 계산한다.
- 장면 안 사진 순서: 첫 사진은 장면을 대표하는 사진(가장 큰 자리)이고, 그 뒤는 찍은 날(`content/photo-dates.json`) 오래된 순이다. 두 번째 큰 자리에는 자연히 가장 오래된 사진이 온다.
- 장면이 하나뿐인 주제는 장면 이름을 주제 이름과 같게 한다. 주제 이름에 "차돌이"처럼 모든 사진에 해당하는 말이나 "나들이"처럼 범위가 애매한 말은 쓰지 않는다.
- 주제 버튼(전체 + 주제, 사진 수 함께)을 누르면 그 주제의 장면만 보인다. 주제별 페이지는 `/moments/[group]`로 미리 만든다(정적 생성). 옛 주제 주소는 `next.config.ts`에서 새 주소로 잇는다.
- 주제 버튼은 공용 칩(`components/ui/Chip.tsx`, `ChipRow.tsx`)으로 만든다. 칩 줄은 늘 한 줄로 두고 넘치면 옆으로 넘긴다(휴대폰은 스크롤바 숨김, 고른 칩이 보이게 옮김).
  칩 줄은 내려도 위에 붙어 있다(휴대폰은 화면 맨 위, 데스크톱은 헤더 아래, paper 바탕 + apricot 아래선). 장면으로 내려갈 때 제목이 가리지 않게 `scroll-mt`를 둔다.
- 주제별 페이지는 제목 "차돌이 사진첩" 아래 설명에 주제 이름을 넣는다: "사계절 사진만 모아 봤어요. 사진을 누르면 크게 볼 수 있어요."
- 주제 버튼 아래에는 보이는 장면의 이름이 있고, 누르면 그 장면으로 내려간다(`#장면id`). 장면이 하나뿐이면 두지 않는다.
- 장면 제목 옆에는 찍은 해("2015–2016", 한 해뿐이면 "2026")를 작게(Jost 16px, shade) 둔다. `lib/gallery.ts`의 `getSceneYears`로 찍은 날에서 계산하고, 날짜 없는 사진은 뺀다.
- 주제별 페이지 끝에는 다음 주제로 가는 링크("다음은 산책 사진이에요 →", `MoreLink`)를 둔다. 순서는 `sceneGroups`, 마지막 주제 다음은 첫 주제(`getNextGroup`).
- 첫 화면의 대표 사진은 `lib/gallery.ts`의 `featuredFiles` 순서를 따른다.
- ABOUT의 "솜뭉치에서 신사로"는 `lib/gallery.ts`의 `ageCoverFiles`(나이별 대표 사진, 오래된 순)를 따른다. 같은 해라도 나이가 다르면 한 장씩 더 둘 수 있다(예: 2016 · 1살, 2016 · 2살). 찍은 날이 있는 사진만 쓰고, 나이는 찍은 달로 계산한다.
- ABOUT은 프로필 · 어디서든 매력쟁이 · 솜뭉치에서 신사로 세 장이다. 프로필은 휴대폰에서 제목 → 사진 → 소개 글 → 표, 데스크톱에서 왼쪽 글·오른쪽 사진이고 사진 윗줄은 제목(차돌이는요)과 맞춘다(라벨 ABOUT은 그 위). 두 장 모두 제목(h2) 아래 설명 한 단락을 두고, 모습 이름은 h3이다. "솜뭉치에서 신사로" 설명은 시간 순서의 한 단락이다: 우리 집에 온 날(생후 N개월) → 오늘로 N일째(홈 DAYS와 같은 계산, `DaysText`)·지금 나이(`AgeText`) → 해마다 한 장씩 모았다는 말. 숫자는 모두 계산값이다.

### 차돌이 일기 (`/stories`)
- 메뉴 이름은 STORIES. 하루일기와 산책 에피소드, 성장 기록을 **하나로 통일**한다. 구분은 `category`로 한다.
- DB에 저장한다. 글쓰기·수정·삭제는 보호자만 할 수 있다 (Server Actions).

```ts
{ slug: "2026-11-16-maple-walk", title: "단풍길에서 간식 사냥",
  date: "2026-11-16", category: "산책",   // 일상 | 산책 | 여행 | 기념일
  cover: "/images/diary/2026-11-16.jpg",   // 선택
  body: "본문 (차돌이 시점도 좋음)" }
```

### 차돌이의 친구들 (`/friends`)
- 페이지 제목은 "차돌이의 친구들 🐾", 상단 메뉴에는 짧게 "친구들"로 표시한다.
- 도감처럼 사진 카드를 격자로 보여주고, 누르면 상세 페이지로 간다.
- 카드에는 도감 번호(No.001), 사진, 이름, 견종, 한 줄 특징을 넣는다.
- 상세: 처음 만난 날, 만난 곳, 성격, 차돌이와의 관계("간식 라이벌" 등).
- 디자인은 도감 느낌만 차용하고, 특정 게임·캐릭터의 로고·이름·디자인은 쓰지 않는다.
- 친구 사진은 **보호자 동의를 받은 것만** 올린다. 보호자 이름·사는 곳 등 개인정보는 넣지 않는다.

```ts
{ slug: "bori", no: 1, name: "보리", breed: "말티즈",
  photo: "/images/friends/bori.jpg", trait: "산책길 단짝",
  metAt: "2020-05", place: "동네 공원", relation: "산책 메이트" }
```

### 방명록 (`/guestbook`)
- 일기와 같은 DB를 쓴다. 닉네임만 입력해서 작성하고, 보호자만 글을 삭제할 수 있다.
- 스팸 방지(글자 수 제한, 짧은 시간 연속 작성 제한)를 넣는다.

### SNS 연결
- 링크는 `lib/site.ts`에서 관리한다. 비어 있으면 화면에 표시하지 않는다.
  - 유튜브: https://www.youtube.com/@Imchadoll
  - 인스타그램 (일상): https://www.instagram.com/ch.adorable/
  - 인스타그램 (산책): https://www.instagram.com/imchadoll/
- 인스타그램이 두 개이므로 아이콘 옆에 "일상", "산책" 라벨을 붙여 구분한다.
- STORIES(일기) 상세 페이지 하단에는 `category`에 맞는 인스타그램(일상/산책) 링크를 보여준다.
- 위치: 메인 첫 화면과 푸터. 아이콘 + 새 탭 열기(`rel="noopener noreferrer"`).

## 디자인 · 문구

- 콘셉트는 "Warm Editorial · 사진 중심의 작은 라이프스타일 매거진". 사진이 주인공이고 UI는 사진보다 눈에 띄지 않는다. 특정 계절에 치우치지 않는다.
- 홈(/)은 "따뜻한 감성 매거진"으로 한 걸음 더 간다: 큰 여백, 큰 사진, 짧은 문구, 번호 달린 작은 라벨. 발랄하기보다 점잖고 따뜻하게.
  섹션 위아래 여백은 휴대폰 80px / 데스크톱 140px(`py-section md:py-section-lg`). /about, /moments는 지금 모습을 지킨다.
- 홈 구조: 표지(Hero) → 01 HELLO(Intro) → 02 ABOUT → 03 DAYS → 04 MOMENTS → 푸터. 함께한 날은 소개의 결론으로 두고, 사진으로 마무리한다.
  바탕은 번갈아 놓는다: HELLO honey / ABOUT paper / DAYS honey / MOMENTS paper / 푸터 honey.
  `honey` 띠는 홈 HELLO·DAYS와 푸터에만 쓴다. honey 구간(HELLO·푸터)의 사진 칸은 불러오기 전 바탕을 apricot으로 준다(`[--photo-bg:var(--color-apricot)]`, `Photo.tsx`의 `photoShape`).
- 색은 차돌이 사진에서 뽑은 여섯 가지만 쓴다. `app/globals.css`의 Tailwind 테마 변수 한 곳에서 관리하고, 새 색은 만들지 않는다.

  | 토큰 | 값 | 차돌이에서 | 용도 | 글자 대비 |
  |---|---|---|---|---|
  | `paper` | #FFFDF9 | 흰 꼬리 | 기본 바탕 (약 65%) | |
  | `honey` | #F6E6CC | 크림 머리털 | 띠(홈 HELLO·DAYS, 푸터), 사진 불러오기 전 바탕 (약 20%) | paper와 1.2:1 |
  | `apricot` | #E4CEAB | 살구 등털 | 구분선·장식 전용, honey 구간의 사진 불러오기 전 바탕 (글자 금지, 이 위 글자는 `ink`만) | |
  | `shade` | #6B625C | 털 그늘 | 보조 글자. 투명도 대신 `shade`를 쓴다 | paper 5.9, honey 4.9 |
  | `ink` | #2A2421 | 까만 코 | 제목·본문, 사진 크게 보기 바탕 | paper 15.1, honey 12.5 |
  | `moss` | #5E6B3A | 모스 올리브 | 하나뿐인 포인트 | paper 5.7, honey 4.7, moss 위 paper 5.7 |

  - 포인트 `moss`는 **다섯 곳에만** 쓴다: 홈 번호 라벨(`SectionLabel`), 링크 밑줄(`MoreLink`·SNS·현재 메뉴·장면 바로가기), 선택된 주제 칩(moss 바탕 + paper 글자), DAYS 리드줄 선(`LeashLine`), 캐러셀 자동 넘김 진행 막대. 넓은 면적·배경에는 쓰지 않는다.
  - 사진 색은 건드리지 않는다.
- 홈 표지(`components/home/Hero.tsx`): 헤더 아래 첫 화면을 꽉 채운다(`--header-h`).
  휴대폰·태블릿은 사진을 꽉 채우고 아래쪽에 CHADOLL·서브타이틀을 얹는다(아래쪽만 그라데이션). 데스크톱(lg)은 왼쪽 3:4 사진 + 오른쪽 큰 CHADOLL.
  가로로 긴 표지 사진이 생기면 데스크톱도 꽉 채우는 방식으로 바꾼다. 이름(h1)과 소개·SNS는 그 아래 인사(`Intro`, `01 — HELLO`)에 둔다.
  인사의 이름은 표지 CHADOLL보다 한 단계 작게 두고(`clamp(2.75rem,7vw,4.5rem)`), 활짝 웃는 작은 사진 하나(`lib/gallery.ts`의 `helloPhoto`)를 곁들인다.
  데스크톱은 왼쪽에 이름 → 소개 → SNS, 오른쪽에 4:5 사진 하나를 두고 위·아래 끝을 글 묶음과 맞춘다. 휴대폰은 이름 → 사진 → 소개.
  헤더 바탕은 늘 paper라 뒤 내용이 비치지 않는다. 홈 맨 위에서만 구분선 없이 시작해 내리면 구분선이 생긴다(`HeaderShell`).
- 글꼴은 두 가지만 쓴다.
  - 한글 본문·제목: SUIT Variable (`app/fonts/SUIT-Variable.woff2`, next/font/local, `font-sans`). 본문 400, 소제목 600, 제목 700.
    파일은 자주 쓰는 한글 2,350자 + 영문·기호, 굵기 400–700만 남긴 것이다(`node scripts/subset-font.mjs`로 다시 만든다). 빠진 글자는 시스템 글꼴로 보이고, 400–700 밖의 굵기는 쓰지 않는다.
  - 영문: Jost (next/font/google, `font-serif`). 로고(CHADOLL), 서브타이틀(이탤릭), 섹션 위 라벨(`Kicker`), 메뉴, 숫자에만 쓴다. 숫자는 `lining-nums`. 영문 글꼴 안에 섞인 한글(예: "4,503일"의 "일")은 SUIT로 보인다.
- 섹션 제목 구조: 영문 라벨 → 한글 제목 → 본문 → 사진. 장식용 영문 문구는 더하지 않는다.
  - 홈: 번호 라벨(`components/ui/SectionLabel.tsx`, 예: `01 — HELLO`). 번호는 인사(HELLO)부터 01로 센다. 번호와 선은 화면 읽기 프로그램에 숨기고 단어만 읽힌다.
    단어는 메뉴 이름이거나 섹션을 한 단어로 부르는 말(HELLO, DAYS)만.
    한글 제목은 "차돌이 + 조사"로 말을 건네는 리듬을 맞춘다: 차돌이는요 · 차돌이와 함께한 지 · 차돌이의 하루하루.
    라벨과 한글 제목은 세 섹션 모두 같은 틀이다: 라벨 아래 `mb-5`, 제목 h2 `text-3xl sm:text-4xl` bold. 본문은 HELLO 소개 글과 같은 20px·줄간격 1.75.
  - 다른 페이지: `Kicker`(메뉴 이름과 같은 단어만).
- 사진은 원본(3:4)을 기준으로 배치에 맞춰 3:4 · 4:5 · 1:1로 자른다(`components/ui/Photo.tsx`의 `ratio`). 푸터 사진만 가로 3:2(`ratio="wide"`)로 쓰고, 파일은 `resize-photos.mjs`의 `FAREWELL`로 따로 만든다. 테두리·그림자 없이 모서리만 아주 살짝(3px).
- 자를 때 차돌이(귀 끝·턱·발)가 잘리면 안 된다. 귀가 사진 맨 위에 닿은 사진은 `lib/gallery.ts`에서 `photo(..., { focus: "top" })`으로 정사각형 칸에서도 위쪽부터 보이게 한다.
- 큰 사진과 작은 사진의 크기를 분명히 다르게 하고, 같은 모양 카드를 반복하지 않는다. 예외: 홈 ABOUT 카드 캐러셀은 같은 모양 카드를 옆으로 넘긴다(순서는 `AboutPreview`의 `homeOrder`, /about 순서와 따로). 홈 MOMENTS는 캐러셀로 바꾸지 않고 한눈에 보이는 펼침면으로 둔다. 펼침면 아래에는 공용 칩으로 사진첩 주제(사진 수 함께)를 여러 줄로 두고, 누르면 그 주제 페이지 맨 위로 간다.
- 그림자·블러·과한 아이콘은 쓰지 않는다. 그라데이션은 사진 위에 얹은 글자를 읽기 쉽게 할 때만 쓴다.
- 움직임은 포인트로만 쓴다. 마우스를 올렸을 때는 짧게만 반응한다: 더 보기 화살표(`MoreLink`), 누를 수 있는 사진 2% 확대(`PhotoButton`).
  - 등장 모션은 한 종류뿐이다: 화면에 들어오면 천천히 올라오며 나타나기(`components/ui/Reveal.tsx`, 700ms, 20px, 같은 묶음은 100ms 간격). 홈과 /about(모습·자란 모습 사진)에 쓴다.
    처음 화면에 이미 보이는 것은 움직이지 않는다. 함께한 날 숫자 카운트업, 캐러셀 자동재생(5~6초)도 홈에만 쓴다. 카운트업이 끝나면 DAYS 리드줄(`LeashLine`)이 왼쪽부터 그려진다(세지 않으면 처음부터 보인다). 숫자 밑에는 오늘 날짜로 계산한 나이 한 줄("차돌이는 올해 12살이에요.")을 둔다.
  - 예외로 표지는 처음 열 때 한 번 CHADOLL → 서브타이틀 → SCROLL이 130ms 간격으로 올라오며 나타나고, SCROLL 옆 선이 왼쪽부터 그려진다(CSS만, `globals.css`의 `hero-in`). 자간은 움직이지 않는다.
  - 캐러셀은 화면에 다 들어온 카드만 진하고 가장자리에 걸친 카드는 opacity 0.6이다. 자동재생 중에는 멈춤 단추 옆 얇은 moss 막대가 다음 카드까지 채워지고, 멈추면 사라진다.
  - transform·opacity만 움직이고, 움직임 줄이기 설정이면 모션·카운트업·자동재생을 모두 끈다(`motion-safe:`, `prefers-reduced-motion`).
- 예외로 겨울(한국 날짜 12~2월, `lib/date.ts`의 `isWinterSeason`)에만 표지 사진에 눈이 한 번 내리고
  귀 끝 두 곳과 정수리에 눈이 쌓인 채 남는다(`components/home/WinterSnow.tsx`). 쌓인 눈은 이어진 한 덩어리로,
  털 속에 조금 묻히게 두고 테두리만 살짝 흐트러뜨린다. 움직임 줄이기 설정이면 내리는 눈은 보이지 않는다.
- 섹션마다 배치를 다르게 하고 왼쪽 정렬을 기본으로 한다.
- **모바일 우선**, 글자는 크고 읽기 쉽게 (어르신 방문자 고려). 본문 18px 이상, 누르는 곳은 48px 이상.
- 푸터는 모든 페이지의 조용한 마무리다: 크지 않은 사진 + "차돌이 보러 또 놀러 오세요"와 SNS → 얇은 선 아래 CHADOLL·서브타이틀, 메뉴(휴대폰에서만), 사진 부탁 문구와 `© 연도 CHADOLL`(두 줄). 사진 위에 글자를 얹지 않는다.
- 모든 페이지에 "맨 위로" 단추(`components/ui/BackToTop.tsx`, 오른쪽 아래 48px 동그라미 화살표)가 있다. 화면 한 번 넘게 내렸을 때만 보인다.
- 화면 문구는 한글, 귀엽고 다정한 말투. 영문은 브랜드·메뉴·라벨에만.
- 이모지는 꼭 필요한 곳에만 쓴다. 제목·라벨·사진 메모에는 쓰지 않고, 메인 페이지는 이모지 없이 만든다.
- 사진은 `photos/`(커밋하지 않음)에 원본을 두고 `node scripts/resize-photos.mjs`로 1200×1600으로 줄여 `public/images/home/`에 넣는다.
- 새 사진은 `scripts/photo-sources.mjs`의 `PHOTOS`에 이어 붙이고, `node scripts/photo-dates.mjs`로 촬영일을 `content/photo-dates.json`에 기록한다. 원본에 날짜가 없으면 null로 남으니 "YYYY-MM"으로 손으로 채운다(다시 실행해도 채운 값은 지켜진다).
- 이미지 파일명은 소문자와 하이픈, `alt`는 한글로 의미 있게 쓴다. 2MB가 넘으면 리사이즈한다.

## 코드 규칙

- 컴포넌트는 PascalCase 파일명 + named export. `page.tsx`, `layout.tsx`만 default export.
- 경로 alias `@/` 사용. `any` 금지.
- 새 라이브러리는 이유를 설명하고 확인받은 뒤 추가한다.
- `.env*`와 비밀 키는 절대 커밋하지 않는다.

## 브랜치 규칙

- `main`: 항상 배포 가능한 상태. **직접 커밋하지 않는다.**
- 작업 브랜치: `타입/영문-설명` (타입은 커밋 규칙과 같음)
  - 예: `feat/friends-page`, `fix/mobile-header`, `content/diary-2026-11-16`
- 보관 브랜치: `archive/v버전-영문-설명` — 지난 디자인 보관용. 수정·병합·삭제하지 않는다.
  - `archive/v1-handwritten-album`: CHADOLL 리뉴얼 전 "차돌이네" 손글씨 앨범 버전 (`f1c702d`)
  - `archive/v2-warm-editorial`: CHADOLL "Warm Editorial" 매거진 버전, 겨울 표지 눈 효과까지 (`a8e72bd`)
- 흐름: `main`에서 브랜치 생성 → 작업 · 커밋 → push (Vercel Preview로 확인) → PR → Squash merge → 브랜치 삭제
- PR 제목은 커밋 메시지 형식을 따른다. 본문에는 변경 내용과 확인한 화면을 적는다.
- 예외: 일기 · 사진 추가 같은 `content` 작업은 보호자가 원하면 `main`에 바로 커밋해도 된다.

## 커밋 규칙

형식: `타입: 한글 설명` (50자 이내, 마침표 없음, 한 커밋에 한 가지 목적)

| 타입 | 용도 |
|---|---|
| `feat` | 새 기능 · 섹션 · 페이지 |
| `fix` | 버그 수정 |
| `style` | 디자인 · CSS · 레이아웃 |
| `content` | 사진 · 일기 · 친구 · 문구 추가/수정 |
| `refactor` | 동작 변화 없는 코드 정리 |
| `docs` | README, CLAUDE.md 등 문서 |
| `chore` | 설정, 패키지 업데이트 |

예: `feat: 친구들 카드 목록 추가`, `content: 11월 16일 산책 일기 추가`

## 작업 방식

- 다음 작업은 **먼저 계획을 보여주고 확인받은 뒤** 진행한다.
  - 새 페이지 · 섹션 · 기능, 폴더 구조 · 공통 레이아웃 · 디자인 테마 변경
  - 새 라이브러리, DB · 외부 서비스 연결, 여러 파일을 한꺼번에 바꾸는 작업
- 문구 · 색 · 간격 조정, 일기 · 친구 추가 같은 작은 작업은 바로 하고 바꾼 내용만 알려준다.
- 애매하면 계획부터 보여준다.
- 커밋과 push 전에 `npm run build` 통과를 확인한다.

## 로드맵

- [ ] 1단계: 메인 소개 (Hero, 프로필, 함께한 날 카운터, 갤러리, 타임라인, SNS 링크) → 배포
  - CHADOLL 리뉴얼: HOME · ABOUT · MOMENTS 분리, 사진 장면 묶음, 매거진 디자인
- [ ] 2단계: DB 연결 → 차돌이 일기(STORIES 메뉴 열기) + 방명록
- [ ] 3단계: 차돌이의 친구들 (도감형 사진 카드)

메뉴는 확장을 고려해 만들되, 아직 없는 페이지는 메뉴에 노출하지 않는다.
