import { personal, publications } from "@/data/profile";
import { PublicationsExplorer } from "../publications/PublicationsExplorer";
import { Section } from "../ui/Section";

/** How many publications the home page shows before linking to /publications. */
const HOME_LIMIT = 6;

export function PublicationsSection({ alt }: { alt?: boolean }) {
  if (!publications.length) return null;

  return (
    <Section id="publications" eyebrow="Research output" title="Publications" alt={alt}>
      <PublicationsExplorer
        publications={publications}
        ownerNames={[personal.name, ...personal.nameVariants]}
        limit={HOME_LIMIT}
      />
    </Section>
  );
}
