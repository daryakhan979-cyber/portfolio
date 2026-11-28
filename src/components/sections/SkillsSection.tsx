import { skills } from "@/data/profile";
import { Badge } from "../ui/Badge";
import { FadeIn } from "../ui/FadeIn";
import { Section } from "../ui/Section";

export function SkillsSection({ alt }: { alt?: boolean }) {
  const groups = Object.entries(skills).filter(([, items]) => items.length > 0);
  if (!groups.length) return null;

  return (
    <Section id="skills" eyebrow="Skills" title="Skills & tools" alt={alt}>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map(([group, items], index) => (
          <FadeIn key={group} delay={index * 0.05}>
            <div className="card-static h-full">
              <h3 className="text-lg font-semibold">{group}</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {items.map((skill) => (
                  <li key={skill}>
                    <Badge className="px-3 py-1 text-sm">{skill}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
