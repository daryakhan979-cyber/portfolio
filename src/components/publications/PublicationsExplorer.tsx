"use client";

import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Publication, PublicationType } from "@/types/profile";
import { PUBLICATION_TYPE_LABELS, countByType, publicationSummary } from "@/lib/citations";
import { PublicationCard } from "./PublicationCard";

type Filter = "all" | PublicationType;
type SortOrder = "newest" | "oldest";

const FILTERS: Filter[] = ["all", "journal", "conference", "preprint", "under-review"];

interface PublicationsExplorerProps {
  publications: Publication[];
  ownerNames: string[];
  /** Group results under year headings (used on /publications). */
  groupByYear?: boolean;
  /** Show at most this many when unfiltered, with a link to the full list. */
  limit?: number;
}

/** Filter tabs, search and sort over the publication list. */
export function PublicationsExplorer({ publications, ownerNames, groupByYear = false, limit }: PublicationsExplorerProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortOrder>("newest");

  const counts = useMemo(() => countByType(publications), [publications]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return publications
      .filter((pub) => filter === "all" || pub.type === filter)
      .filter(
        (pub) =>
          !needle ||
          [pub.title, pub.venue, String(pub.year), ...pub.authors].some((field) => field.toLowerCase().includes(needle)),
      )
      .sort((a, b) => (sort === "newest" ? b.year - a.year : a.year - b.year));
  }, [publications, filter, query, sort]);

  const isFiltered = filter !== "all" || query.trim() !== "";
  const visible = limit && !isFiltered ? results.slice(0, limit) : results;
  const hiddenCount = results.length - visible.length;

  const byYear = new Map<number, Publication[]>();
  for (const pub of visible) byYear.set(pub.year, [...(byYear.get(pub.year) ?? []), pub]);
  const groups = [...byYear.entries()];

  return (
    <div>
      <p className="mb-6 text-sm font-medium text-muted">{publicationSummary(publications)}</p>

      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by publication type" className="flex flex-wrap gap-2">
          {FILTERS.filter((f) => f === "all" || counts[f] > 0).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                filter === f
                  ? "border-primary bg-primary text-primary-fg"
                  : "border-border bg-surface text-text hover:border-accent hover:text-accent"
              }`}
            >
              {f === "all" ? "All" : PUBLICATION_TYPE_LABELS[f]}
              <span className="ml-1.5 opacity-70">{f === "all" ? publications.length : counts[f]}</span>
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <label className="relative flex-1 lg:w-64 lg:flex-none">
            <span className="sr-only">Search publications</span>
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search title, venue, author…"
              className="input pl-9"
            />
          </label>
          <label>
            <span className="sr-only">Sort by year</span>
            <select value={sort} onChange={(event) => setSort(event.target.value as SortOrder)} className="input pr-8">
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </label>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {results.length} publication{results.length === 1 ? "" : "s"} shown
      </p>

      {results.length === 0 && (
        <p className="rounded-lg border border-dashed border-border p-8 text-center text-muted">
          No publications match your search.
        </p>
      )}

      {groupByYear ? (
        <div className="space-y-10">
          {groups.map(([year, pubs]) => (
            <section key={year} aria-labelledby={`year-${year}`}>
              <h2 id={`year-${year}`} className="mb-4 flex items-center gap-3 text-2xl font-semibold">
                {year}
                <span className="h-px flex-1 bg-border" aria-hidden="true" />
              </h2>
              <ol className="space-y-4">
                {pubs.map((pub) => (
                  <li key={pub.id}>
                    <PublicationCard pub={pub} ownerNames={ownerNames} headingLevel="h3" />
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      ) : (
        <ol className="space-y-4">
          {visible.map((pub) => (
            <li key={pub.id}>
              <PublicationCard pub={pub} ownerNames={ownerNames} />
            </li>
          ))}
        </ol>
      )}

      {limit !== undefined && (
        <div className="mt-8 text-center">
          <Link href="/publications/" className="btn btn-outline">
            {hiddenCount > 0 ? `View all ${publications.length} publications` : "Publications page & BibTeX download"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}
