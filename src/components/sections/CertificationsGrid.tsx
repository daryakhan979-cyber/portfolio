"use client";

import { BadgeCheck, ExternalLink } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import type { Certification } from "@/types/profile";
import { formatYearMonth } from "@/lib/dates";
import { asset } from "@/lib/site";
import { Badge } from "../ui/Badge";
import { CopyButton } from "../ui/CopyButton";

const ALL = "All";

/** Certification cards with category chips and an issuer dropdown. */
export function CertificationsGrid({ certifications }: { certifications: Certification[] }) {
  const [category, setCategory] = useState(ALL);
  const [issuer, setIssuer] = useState(ALL);

  const categories = useMemo(() => [ALL, ...new Set(certifications.map((c) => c.category))], [certifications]);
  const issuers = useMemo(() => [ALL, ...new Set(certifications.map((c) => c.issuer))].sort(), [certifications]);

  const visible = certifications
    .filter((c) => category === ALL || c.category === category)
    .filter((c) => issuer === ALL || c.issuer === issuer)
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                category === c
                  ? "border-primary bg-primary text-primary-fg"
                  : "border-border bg-surface text-text hover:border-accent hover:text-accent"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        {issuers.length > 2 && (
          <label className="flex items-center gap-2 text-sm text-muted">
            Issuer
            <select value={issuer} onChange={(event) => setIssuer(event.target.value)} className="input w-auto pr-8">
              {issuers.map((i) => (
                <option key={i} value={i}>
                  {i === ALL ? "All issuers" : i}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length} certification{visible.length === 1 ? "" : "s"} shown
      </p>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((cert) => (
          <li key={`${cert.name}-${cert.issuer}`}>
            <article className="card flex h-full flex-col">
              <div className="flex items-start gap-4">
                {cert.logo ? (
                  <Image
                    src={asset(cert.logo)}
                    alt=""
                    width={48}
                    height={48}
                    className="h-12 w-12 shrink-0 rounded-lg border border-border object-contain p-1"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent-soft font-display text-xl font-bold text-accent"
                  >
                    {cert.issuer[0]}
                  </span>
                )}
                <div className="min-w-0">
                  <h3 className="text-base leading-snug font-semibold">{cert.name}</h3>
                  <p className="mt-0.5 text-sm text-muted">{cert.issuer}</p>
                </div>
              </div>

              <dl className="mt-4 space-y-1 text-sm">
                <div className="flex gap-2">
                  <dt className="text-muted">Issued</dt>
                  <dd className="font-medium text-text">{formatYearMonth(cert.date)}</dd>
                </div>
                {cert.credentialId && (
                  <div className="flex items-center gap-2">
                    <dt className="text-muted">ID</dt>
                    <dd className="flex min-w-0 items-center gap-1">
                      <code className="truncate font-mono text-xs text-text">{cert.credentialId}</code>
                      <CopyButton
                        text={cert.credentialId}
                        successMessage="Credential ID copied"
                        ariaLabel={`Copy credential ID for ${cert.name}`}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded text-muted hover:bg-surface-2 hover:text-accent"
                      />
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-auto flex items-center justify-between gap-2 pt-5">
                <Badge variant="outline">{cert.category}</Badge>
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                    aria-label={`Verify ${cert.name} (opens in a new tab)`}
                  >
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Verify
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
