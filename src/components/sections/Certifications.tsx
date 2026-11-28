import { certifications } from "@/data/profile";
import { Section } from "../ui/Section";
import { CertificationsGrid } from "./CertificationsGrid";

export function Certifications({ alt }: { alt?: boolean }) {
  if (!certifications.length) return null;

  return (
    <Section
      id="certifications"
      eyebrow="Credentials"
      title="Certifications"
      intro="Every certificate links to the issuer's own verification page."
      alt={alt}
    >
      <CertificationsGrid certifications={certifications} />
    </Section>
  );
}
