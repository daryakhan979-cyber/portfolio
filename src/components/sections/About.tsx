import { GraduationCap, Target } from "lucide-react";
import { personal, researchStatement, targetProgrammes } from "@/data/profile";
import { Badge } from "../ui/Badge";
import { FadeIn } from "../ui/FadeIn";
import { Section } from "../ui/Section";

export function About({ alt }: { alt?: boolean }) {
  const { degree, field, interests, statement } = researchStatement;

  return (
    <Section id="about" eyebrow="About" title="About & research statement" alt={alt}>
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <FadeIn className="space-y-8">
          <div className="space-y-4 text-base leading-relaxed sm:text-lg">
            {personal.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {statement.length > 0 && (
            <div className="border-l-4 border-accent pl-5">
              <h3 className="text-xl font-semibold sm:text-2xl">
                Why I&rsquo;m pursuing a {degree} in {field}
              </h3>
              <div className="mt-3 space-y-4 leading-relaxed">
                {statement.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          )}
        </FadeIn>

        <FadeIn delay={0.1} className="space-y-6">
          {interests.length > 0 && (
            <div className="card-static">
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <Target className="h-5 w-5 text-accent" aria-hidden="true" />
                Research interests
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <li key={interest}>
                    <Badge variant="accent" className="px-3 py-1 text-sm">
                      {interest}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {targetProgrammes.length > 0 && (
            <div className="card-static">
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <GraduationCap className="h-5 w-5 text-accent" aria-hidden="true" />
                Target programmes
              </h3>
              <ul className="mt-4 space-y-4">
                {targetProgrammes.map((programme) => (
                  <li key={programme.name} className="text-sm">
                    <p className="font-semibold text-ink">{programme.name}</p>
                    <p className="text-muted">
                      {programme.degree} · {programme.destination}
                    </p>
                    {programme.status && <p className="mt-0.5 text-xs font-medium text-accent">{programme.status}</p>}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </FadeIn>
      </div>
    </Section>
  );
}
