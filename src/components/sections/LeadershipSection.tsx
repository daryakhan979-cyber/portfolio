import { Users } from "lucide-react";
import { leadership } from "@/data/profile";
import { FadeIn } from "../ui/FadeIn";
import { Section } from "../ui/Section";

export function LeadershipSection({ alt }: { alt?: boolean }) {
  if (!leadership.length) return null;

  return (
    <Section id="leadership" eyebrow="Service" title="Leadership & volunteering" alt={alt}>
      <ul className="grid gap-5 md:grid-cols-2">
        {leadership.map((item) => (
          <li key={`${item.role}-${item.organisation}`}>
            <FadeIn className="h-full">
              <article className="card-static flex h-full gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent"
                >
                  <Users className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg leading-snug font-semibold">{item.role}</h3>
                  <p className="text-sm font-medium text-text">{item.organisation}</p>
                  <p className="text-sm text-muted">{item.period}</p>
                  <p className="mt-2 text-sm leading-relaxed">{item.description}</p>
                </div>
              </article>
            </FadeIn>
          </li>
        ))}
      </ul>
    </Section>
  );
}
