import { Award as AwardIcon } from "lucide-react";
import { awards } from "@/data/profile";
import { FadeIn } from "../ui/FadeIn";
import { Section } from "../ui/Section";

export function Awards({ alt }: { alt?: boolean }) {
  if (!awards.length) return null;
  const sorted = [...awards].sort((a, b) => b.year - a.year);

  return (
    <Section id="awards" eyebrow="Recognition" title="Awards & honours" alt={alt}>
      <FadeIn>
        <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface">
          {sorted.map((award) => (
            <li key={`${award.title}-${award.year}`} className="flex gap-4 p-4 sm:items-center sm:p-5">
              <span className="w-12 shrink-0 font-display text-lg font-semibold text-accent tabular-nums">{award.year}</span>
              <AwardIcon className="mt-0.5 hidden h-5 w-5 shrink-0 text-gold sm:block" aria-hidden="true" />
              <div>
                <p className="font-semibold text-ink">{award.title}</p>
                <p className="text-sm text-muted">
                  {award.body}
                  {award.detail && ` — ${award.detail}`}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </FadeIn>
    </Section>
  );
}
