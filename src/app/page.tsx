import type { ComponentType } from "react";
import { About } from "@/components/sections/About";
import { Awards } from "@/components/sections/Awards";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { Hero } from "@/components/sections/Hero";
import { LanguagesScores } from "@/components/sections/LanguagesScores";
import { LeadershipSection } from "@/components/sections/LeadershipSection";
import { Projects } from "@/components/sections/Projects";
import { PublicationsSection } from "@/components/sections/PublicationsSection";
import { QuickView } from "@/components/sections/QuickView";
import { Referees } from "@/components/sections/Referees";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { TeachingSection } from "@/components/sections/TeachingSection";
import { JsonLd } from "@/components/ui/JsonLd";
import { publications } from "@/data/profile";
import { scholarlyArticleJsonLd } from "@/lib/jsonld";
import { sectionLinks, type SectionId } from "@/lib/sections";

const SECTION_COMPONENTS: Record<SectionId, ComponentType<{ alt?: boolean }>> = {
  about: About,
  education: Education,
  experience: ExperienceSection,
  publications: PublicationsSection,
  certifications: Certifications,
  projects: Projects,
  teaching: TeachingSection,
  awards: Awards,
  skills: SkillsSection,
  languages: LanguagesScores,
  leadership: LeadershipSection,
  referees: Referees,
  contact: Contact,
};

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <QuickView />
      {/* Only visible sections are rendered; backgrounds alternate across them. */}
      {sectionLinks.map(({ id }, index) => {
        const Component = SECTION_COMPONENTS[id];
        return <Component key={id} alt={index % 2 === 1} />;
      })}
      {publications.length > 0 && <JsonLd data={publications.map(scholarlyArticleJsonLd)} />}
    </main>
  );
}
