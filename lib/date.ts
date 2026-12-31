import { chadol } from "@/lib/site";

type YearMonthDay = { year: number; month: number; day: number };

const seoulFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Seoul",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** 방문자가 어디에 있든 한국 날짜를 기준으로 계산한다. */
export function getSeoulDate(now: Date): YearMonthDay {
  const [year, month, day] = seoulFormatter.format(now).split("-").map(Number);
  return { year, month, day };
}

function parseDate(value: string): YearMonthDay {
  const [year, month, day] = value.split("-").map(Number);
  return { year, month, day };
}

function toDayNumber({ year, month, day }: YearMonthDay): number {
  return Math.floor(Date.UTC(year, month - 1, day) / 86_400_000);
}

/** 어느 해·달의 차돌이 만 나이. 태어난 날을 몰라서 태어난 달의 1일을 생일로 본다. */
function ageIn(year: number, month: number): number {
  const birth = chadol.birth;
  const hadBirthdayThisYear = month >= birth.month;
  return year - birth.year - (hadBirthdayThisYear ? 0 : 1);
}

/** 차돌이 만 나이 (오늘 기준) */
export function getAge(now: Date = new Date()): number {
  const today = getSeoulDate(now);
  return ageIn(today.year, today.month);
}

export type TakenDate = {
  year: number;
  month: number;
  /** 그때 만 나이 */
  age: number;
  /** 태어난 달부터 지난 달 수 (1살 전 사진에 "생후 N개월"로 쓴다) */
  months: number;
};

/** 사진 찍은 달("2021-11")과 그때 차돌이 나이 */
export function getTakenDate(taken: string): TakenDate {
  const [year, month] = taken.split("-").map(Number);
  const months = (year - chadol.birth.year) * 12 + (month - chadol.birth.month);
  return { year, month, age: ageIn(year, month), months };
}

const ones = ["", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉"];

/** 나이를 우리말 숫자로 (1 → "한", 12 → "열두", 20 → "스무"). 30 이상은 숫자 그대로. */
export function koreanAge(n: number): string {
  if (n < 10) return ones[n];
  if (n < 20) return `열${ones[n - 10]}`;
  if (n === 20) return "스무";
  if (n < 30) return `스물${ones[n - 20]}`;
  return String(n);
}

/** 사진 찍은 달의 나이를 말로 ("생후 8개월", "열두 살") */
export function getAgeLabel(taken: string): string {
  const { age, months } = getTakenDate(taken);
  return age === 0 ? `생후 ${months}개월` : `${koreanAge(age)} 살`;
}

/** 찍은 달을 말로 ("2026년 12월") */
export function getMonthLabel(taken: string): string {
  const { year, month } = getTakenDate(taken);
  return `${year}년 ${month}월`;
}

/** 겨울(한국 날짜로 12월 1일 ~ 2월 말일)인지. 표지에 눈을 내릴 때 쓴다. */
export function isWinterSeason(now: Date = new Date()): boolean {
  const { month } = getSeoulDate(now);
  return month === 12 || month === 1 || month === 2;
}

/** 새해 첫날(한국 날짜로 1월 1일)인지. 표지에 새해 인사를 띄울 때 쓴다. */
export function isNewYearsDay(now: Date = new Date()): boolean {
  const { month, day } = getSeoulDate(now);
  return month === 1 && day === 1;
}

/** 함께한 일수. 우리 집에 온 날을 1일째로 센다. */
export function getDaysTogether(now: Date = new Date()): number {
  const today = toDayNumber(getSeoulDate(now));
  const start = toDayNumber(parseDate(chadol.adoptedOn));
  return today - start + 1;
}

// sv-SE 는 "2027-01-01 02:46" 모양으로 적는다.
const seoulTimeFormatter = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Seoul",
  dateStyle: "short",
  timeStyle: "short",
});

/** 한국 시각으로 "2027.01.01 02:46" */
export function formatSeoulTime(date: Date): string {
  return seoulTimeFormatter.format(date).replaceAll("-", ".");
}
