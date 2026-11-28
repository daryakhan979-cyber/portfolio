import type { ComponentType } from "react";
import { socialLinks } from "@/data/profile";
import type { SocialLinks as SocialLinksType } from "@/types/profile";
import { GitHubIcon, GoogleScholarIcon, LinkedInIcon, OrcidIcon, ResearchGateIcon } from "./BrandIcons";

const NETWORKS: { key: keyof SocialLinksType; label: string; Icon: ComponentType<{ className?: string }> }[] = [
  { key: "googleScholar", label: "Google Scholar", Icon: GoogleScholarIcon },
  { key: "orcid", label: "ORCID", Icon: OrcidIcon },
  { key: "researchGate", label: "ResearchGate", Icon: ResearchGateIcon },
  { key: "linkedin", label: "LinkedIn", Icon: LinkedInIcon },
  { key: "github", label: "GitHub", Icon: GitHubIcon },
];

/** Icon links for every profile filled in under `socialLinks`. */
export function SocialLinks({ className = "" }: { className?: string }) {
  const items = NETWORKS.filter(({ key }) => socialLinks[key]);
  if (!items.length) return null;

  return (
    <ul className={`flex flex-wrap items-center gap-1 ${className}`}>
      {items.map(({ key, label, Icon }) => (
        <li key={key}>
          <a
            href={socialLinks[key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} profile (opens in a new tab)`}
            title={label}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-accent"
          >
            <Icon className="h-5 w-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
