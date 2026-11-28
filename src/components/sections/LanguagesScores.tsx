import { Languages as LanguagesIcon } from "lucide-react";
import { languages, testScores } from "@/data/profile";
import { formatYearMonth } from "@/lib/dates";
import { FadeIn } from "../ui/FadeIn";
import { Section } from "../ui/Section";

export function LanguagesScores({ alt }: { alt?: boolean }) {
  if (!languages.length && !testScores.length) return null;

  return (
    <Section id="languages" eyebrow="Languages" title="Languages & test scores" alt={alt}>
      <div className="grid gap-5 lg:grid-cols-3">
        {testScores.map((score) => (
          <FadeIn key={score.test}>
            <article className="card-static h-full">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">{score.test}</h3>
                  <p className="text-sm text-muted">Taken {formatYearMonth(score.date)}</p>
                </div>
                <p className="text-right">
                  <span className="font-display text-4xl font-semibold text-ink">{score.overall}</span>
                  {score.outOf && <span className="text-sm text-muted"> / {score.outOf}</span>}
                  <span className="block text-xs tracking-wide text-muted uppercase">Overall</span>
                </p>
              </div>
              {score.breakdown && score.breakdown.length > 0 && (
                <dl className="mt-5 grid grid-cols-2 gap-2">
                  {score.breakdown.map((part) => (
                    <div key={part.label} className="rounded-lg bg-surface-2 px-3 py-2">
                      <dt className="text-xs text-muted">{part.label}</dt>
                      <dd className="font-display text-xl font-semibold text-ink">{part.score}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </article>
          </FadeIn>
        ))}

        {languages.length > 0 && (
          <FadeIn>
            <article className="card-static h-full">
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <LanguagesIcon className="h-5 w-5 text-accent" aria-hidden="true" />
                Languages spoken
              </h3>
              <dl className="mt-4 space-y-3">
                {languages.map((language) => (
                  <div key={language.name} className="flex items-baseline justify-between gap-3 border-b border-border pb-2 last:border-0">
                    <dt className="font-medium text-ink">{language.name}</dt>
                    <dd className="text-right text-sm text-muted">{language.level}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </FadeIn>
        )}
      </div>
    </Section>
  );
}
