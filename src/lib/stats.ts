/**
 * Quick View counters — computed from the data file, never typed by hand.
 */
import { certifications, education, experience, projects, publications, testScores } from "@/data/profile";
import type { Experience } from "@/types/profile";
import { currentMonthIndex, monthIndex } from "./dates";

export interface QuickStat {
  label: string;
  value: number;
  decimals: number;
  suffix?: string;
  detail?: string;
}

/** Total months of experience, merging overlapping roles so they are not double-counted. */
export function totalExperienceMonths(items: Experience[]): number {
  const ranges = items
    .map((item) => [monthIndex(item.start), item.end ? monthIndex(item.end) : currentMonthIndex()] as const)
    .sort((a, b) => a[0] - b[0]);

  let total = 0;
  let current: [number, number] | null = null;
  for (const [start, end] of ranges) {
    if (current && start <= current[1] + 1) {
      current[1] = Math.max(current[1], end);
    } else {
      if (current) total += current[1] - current[0] + 1;
      current = [start, end];
    }
  }
  if (current) total += current[1] - current[0] + 1;
  return total;
}

function decimalsOf(value: string): number {
  return value.includes(".") ? value.split(".")[1].length : 0;
}

export function getQuickStats(): QuickStat[] {
  const stats: QuickStat[] = [];

  const months = totalExperienceMonths(experience);
  if (months >= 12) {
    const years = Math.floor(months / 12);
    stats.push({
      label: "Years of experience",
      value: years,
      decimals: 0,
      suffix: months % 12 ? "+" : "",
    });
  } else if (months > 0) {
    stats.push({ label: "Months of experience", value: months, decimals: 0 });
  }

  if (publications.length) {
    const peerReviewed = publications.filter((p) => p.type === "journal" || p.type === "conference").length;
    stats.push({
      label: "Publications",
      value: publications.length,
      decimals: 0,
      detail: `${peerReviewed} peer-reviewed`,
    });
  }

  const graded = education.find((e) => typeof e.cgpa === "number");
  if (graded?.cgpa !== undefined) {
    stats.push({
      label: "CGPA",
      value: graded.cgpa,
      decimals: 2,
      suffix: graded.cgpaScale ? ` / ${graded.cgpaScale.toFixed(1)}` : "",
      detail: graded.degree,
    });
  }

  const score = testScores.find((t) => t.showInQuickView) ?? testScores[0];
  if (score && !Number.isNaN(Number.parseFloat(score.overall))) {
    stats.push({
      label: score.test,
      value: Number.parseFloat(score.overall),
      decimals: decimalsOf(score.overall),
      suffix: score.outOf ? ` / ${score.outOf}` : "",
      detail: "Overall score",
    });
  }

  if (certifications.length) {
    stats.push({ label: "Certifications", value: certifications.length, decimals: 0, detail: "Verified credentials" });
  }

  if (projects.length) {
    stats.push({ label: "Projects", value: projects.length, decimals: 0, detail: "Open source & research" });
  }

  return stats;
}
