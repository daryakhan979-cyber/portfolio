import type { ReactNode } from "react";
import { FadeIn } from "./FadeIn";

interface SectionProps {
  id: string;
  title: string;
  /** Short subtitle under the heading (used when no `intro` is given). */
  eyebrow?: string;
  intro?: ReactNode;
  /** Alternate background tone so consecutive sections are easy to tell apart. */
  alt?: boolean;
  children: ReactNode;
}

/** Standard home-page section: amber bar, bold heading, subtitle and content. */
export function Section({ id, title, eyebrow, intro, alt = false, children }: SectionProps) {
  // Skip an eyebrow that only repeats the title (e.g. "Projects" under "Selected projects").
  const eyebrowAdds = eyebrow && !title.toLowerCase().includes(eyebrow.toLowerCase());
  const subtitle = intro ?? (eyebrowAdds ? eyebrow : undefined);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-20 py-16 sm:py-24 ${alt ? "bg-bg-alt" : ""}`}
    >
      <div className="container-page">
        <FadeIn>
          <header className="mb-10 max-w-3xl sm:mb-12">
            <span aria-hidden="true" className="title-bar" />
            <h2 id={`${id}-heading`} className="text-4xl font-bold tracking-tight sm:text-5xl">
              {title}
            </h2>
            {subtitle && <div className="mt-3 text-base text-muted">{subtitle}</div>}
          </header>
        </FadeIn>
        {children}
      </div>
    </section>
  );
}
