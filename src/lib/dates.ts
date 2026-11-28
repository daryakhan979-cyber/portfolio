import type { YearMonth } from "@/types/profile";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

interface ParsedMonth {
  year: number;
  /** 1–12 */
  month: number;
}

function parse(value: YearMonth): ParsedMonth {
  const [year, month] = value.split("-");
  return { year: Number(year), month: month ? Number(month) : 1 };
}

function current(): ParsedMonth {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1 };
}

/** "2023-09" → "Sep 2023", "2023" → "2023", undefined → "Present". */
export function formatYearMonth(value?: YearMonth): string {
  if (!value) return "Present";
  const { year, month } = parse(value);
  return value.includes("-") ? `${MONTHS[month - 1]} ${year}` : String(year);
}

/** "Sep 2021 – Jul 2023" or "Aug 2023 – Present". */
export function formatRange(start: YearMonth, end?: YearMonth): string {
  return `${formatYearMonth(start)} – ${formatYearMonth(end)}`;
}

/** Year-only range, e.g. "2021 – 2023". */
export function formatYearRange(start: YearMonth, end?: YearMonth): string {
  return `${parse(start).year} – ${end ? parse(end).year : "Present"}`;
}

/** Inclusive number of months between two dates (open end = this month). */
export function monthsBetween(start: YearMonth, end?: YearMonth): number {
  const a = parse(start);
  const b = end ? parse(end) : current();
  return Math.max(1, (b.year - a.year) * 12 + (b.month - a.month) + 1);
}

/** 28 → "2 yrs 4 mos". */
export function formatDuration(months: number): string {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (rest) parts.push(`${rest} mo${rest > 1 ? "s" : ""}`);
  return parts.join(" ") || "1 mo";
}

/** Month index used to merge overlapping date ranges. */
export function monthIndex(value: YearMonth): number {
  const { year, month } = parse(value);
  return year * 12 + (month - 1);
}

export function currentMonthIndex(): number {
  const { year, month } = current();
  return year * 12 + (month - 1);
}
