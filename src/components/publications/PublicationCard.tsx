"use client";

import { ExternalLink, FileDown, Quote } from "lucide-react";
import type { Publication, PublicationType } from "@/types/profile";
import { PUBLICATION_TYPE_LABELS, doiUrl, toAPA, toBibTeX } from "@/lib/citations";
import { asset } from "@/lib/site";
import { Badge, type BadgeVariant } from "../ui/Badge";
import { CopyButton } from "../ui/CopyButton";
import { AuthorList } from "./AuthorList";

const TYPE_VARIANTS: Record<PublicationType, BadgeVariant> = {
  journal: "primary",
  conference: "accent",
  preprint: "outline",
  "under-review": "gold",
};

interface PublicationCardProps {
  pub: Publication;
  ownerNames: string[];
  /** Heading level for the title, so it nests correctly on each page. */
  headingLevel?: "h3" | "h4";
}

export function PublicationCard({ pub, ownerNames, headingLevel = "h3" }: PublicationCardProps) {
  const Heading = headingLevel;
  const details = [pub.volume && `Vol. ${pub.volume}`, pub.issue && `No. ${pub.issue}`, pub.pages && `pp. ${pub.pages}`]
    .filter(Boolean)
    .join(", ");

  return (
    <article id={`pub-${pub.id}`} className="card scroll-mt-24 target:ring-2 target:ring-accent">
      <ul className="mb-3 flex flex-wrap gap-1.5" aria-label="Publication type and indexing">
        <li>
          <Badge variant={TYPE_VARIANTS[pub.type]}>{PUBLICATION_TYPE_LABELS[pub.type]}</Badge>
        </li>
        {pub.indexing?.map((index) => (
          <li key={index}>
            <Badge variant="outline">{index}</Badge>
          </li>
        ))}
        {pub.hecCategory && (
          <li>
            <Badge variant="outline">HEC {pub.hecCategory}</Badge>
          </li>
        )}
        {pub.impactFactor !== undefined && (
          <li>
            <Badge variant="gold">IF {pub.impactFactor.toFixed(1)}</Badge>
          </li>
        )}
      </ul>

      <Heading className="text-lg leading-snug font-semibold sm:text-xl">{pub.title}</Heading>
      <p className="mt-2 text-sm leading-relaxed text-text">
        <AuthorList authors={pub.authors} ownerNames={ownerNames} />
      </p>
      <p className="mt-1 text-sm text-muted">
        <em>{pub.venue}</em>
        {details && `, ${details}`} · {pub.year}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {pub.doi && (
          <a
            href={doiUrl(pub.doi)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
            aria-label={`DOI for ${pub.title} (opens in a new tab)`}
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            DOI
          </a>
        )}
        {!pub.doi && pub.url && (
          <a
            href={pub.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
            aria-label={`Link to ${pub.title} (opens in a new tab)`}
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            Link
          </a>
        )}
        {pub.pdf && (
          <a
            href={asset(pub.pdf)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
            aria-label={`PDF of ${pub.title} (opens in a new tab)`}
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            PDF
          </a>
        )}
        <CopyButton text={toBibTeX(pub)} successMessage="BibTeX copied to clipboard" ariaLabel={`Copy BibTeX for ${pub.title}`}>
          <Quote className="h-3.5 w-3.5" aria-hidden="true" />
          Copy BibTeX
        </CopyButton>
        <CopyButton text={toAPA(pub)} successMessage="APA citation copied" ariaLabel={`Copy APA citation for ${pub.title}`}>
          <Quote className="h-3.5 w-3.5" aria-hidden="true" />
          Copy APA
        </CopyButton>
      </div>
    </article>
  );
}
