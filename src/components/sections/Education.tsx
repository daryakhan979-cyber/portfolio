import { BookOpen, CalendarDays, MapPin, UserRound } from "lucide-react";
import { education } from "@/data/profile";
import { formatYearRange } from "@/lib/dates";
import { Badge } from "../ui/Badge";
import { FadeIn } from "../ui/FadeIn";
import { Section } from "../ui/Section";
import { Timeline, TimelineItem } from "../ui/TimelineItem";

export function Education({ alt }: { alt?: boolean }) {
  if (!education.length) return null;

  return (
    <Section id="education" eyebrow="Education" title="Academic background" alt={alt}>
      <Timeline>
        {education.map((item) => (
          <TimelineItem key={`${item.degree}-${item.institution}`} active={!item.end}>
            <FadeIn className="card-static">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold">{item.degree}</h3>
                  <p className="mt-1 font-medium text-text">{item.institution}</p>
                </div>
                <div className="flex flex-wrap gap-2 sm:justify-end">
                  {item.cgpa !== undefined && (
                    <Badge variant="accent">
                      CGPA {item.cgpa.toFixed(2)}
                      {item.cgpaScale ? ` / ${item.cgpaScale.toFixed(2)}` : ""}
                    </Badge>
                  )}
                  {item.grade && <Badge variant="accent">{item.grade}</Badge>}
                </div>
              </div>

              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
                <li className="flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  {formatYearRange(item.start, item.end)}
                </li>
                {item.location && (
                  <li className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    {item.location}
                  </li>
                )}
              </ul>

              {(item.thesisTitle || item.supervisor) && (
                <dl className="mt-4 space-y-2 rounded-lg bg-surface-2 p-4 text-sm">
                  {item.thesisTitle && (
                    <div className="flex gap-2">
                      <dt className="flex items-center gap-1.5 font-semibold text-ink">
                        <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="sr-only">Thesis</span>
                      </dt>
                      <dd className="italic">{item.thesisTitle}</dd>
                    </div>
                  )}
                  {item.supervisor && (
                    <div className="flex gap-2">
                      <dt className="flex items-center gap-1.5 font-semibold text-ink">
                        <UserRound className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="sr-only">Supervisor</span>
                      </dt>
                      <dd>Supervised by {item.supervisor}</dd>
                    </div>
                  )}
                </dl>
              )}

              {item.highlights && item.highlights.length > 0 && (
                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm marker:text-accent">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              )}
            </FadeIn>
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  );
}
