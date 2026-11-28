import { Presentation } from "lucide-react";
import { teaching } from "@/data/profile";
import { FadeIn } from "../ui/FadeIn";
import { Section } from "../ui/Section";

export function TeachingSection({ alt }: { alt?: boolean }) {
  if (!teaching.length) return null;

  return (
    <Section id="teaching" eyebrow="Teaching" title="Teaching & mentoring" alt={alt}>
      <ul className="grid gap-5 md:grid-cols-2">
        {teaching.map((item) => (
          <li key={`${item.course}-${item.terms}`}>
            <FadeIn className="h-full">
              <article className="card-static flex h-full gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent"
                >
                  <Presentation className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg leading-snug font-semibold">{item.course}</h3>
                  <p className="mt-1 text-sm font-medium text-text">
                    {item.role} · {item.institution}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">{item.terms}</p>
                  {item.details && <p className="mt-2 text-sm leading-relaxed">{item.details}</p>}
                </div>
              </article>
            </FadeIn>
          </li>
        ))}
      </ul>
    </Section>
  );
}
