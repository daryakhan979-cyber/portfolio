import { experience } from "@/data/profile";
import { formatDuration, formatRange, monthsBetween } from "@/lib/dates";
import { FadeIn } from "../ui/FadeIn";
import { Section } from "../ui/Section";
import { Timeline, TimelineItem } from "../ui/TimelineItem";
import { ExperienceCard } from "./ExperienceCard";

export function ExperienceSection({ alt }: { alt?: boolean }) {
  if (!experience.length) return null;

  return (
    <Section id="experience" eyebrow="Experience" title="Professional & research experience" alt={alt}>
      <Timeline>
        {experience.map((item, index) => (
          <TimelineItem key={`${item.role}-${item.organisation}`} active={!item.end}>
            <FadeIn>
              <ExperienceCard
                item={item}
                range={formatRange(item.start, item.end)}
                duration={formatDuration(monthsBetween(item.start, item.end))}
                defaultOpen={!item.end || index === 0}
              />
            </FadeIn>
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  );
}
