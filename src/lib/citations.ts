/**
 * Citation helpers. BibTeX and APA strings are generated from the data file,
 * never written by hand, so they always match what the site shows.
 */
import type { Publication, PublicationType } from "@/types/profile";

interface NameParts {
  given: string[];
  family: string;
}

/** Splits "Ayesha Siddiqui" or "Siddiqui, Ayesha" into given names and family name. */
export function splitName(full: string): NameParts {
  if (full.includes(",")) {
    const [family, rest = ""] = full.split(",").map((s) => s.trim());
    return { family, given: rest.split(/\s+/).filter(Boolean) };
  }
  const parts = full.trim().split(/\s+/);
  const family = parts.pop() ?? "";
  return { family, given: parts };
}

function normalise(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * True when an author string refers to the site owner: an exact match with any
 * of `ownerNames`, or the same family name with the same first initial
 * ("A. Ahmed" matches "Asfandyar Ahmed").
 */
export function isOwner(author: string, ownerNames: string[]): boolean {
  const target = normalise(author);
  if (ownerNames.some((name) => normalise(name) === target)) return true;
  const a = splitName(author);
  return ownerNames.some((name) => {
    const o = splitName(name);
    const aInitial = normalise(a.given[0] ?? "")[0];
    const oInitial = normalise(o.given[0] ?? "")[0];
    return Boolean(aInitial) && aInitial === oInitial && normalise(a.family) === normalise(o.family);
  });
}

export const PUBLICATION_TYPE_LABELS: Record<PublicationType, string> = {
  journal: "Journal",
  conference: "Conference",
  preprint: "Preprint",
  "under-review": "Under Review",
};

export function doiUrl(doi: string): string {
  return `https://doi.org/${doi.replace(/^https?:\/\/(dx\.)?doi\.org\//, "")}`;
}

// ---------------------------------------------------------------------------
// BibTeX
// ---------------------------------------------------------------------------

const BIBTEX_TYPES: Record<PublicationType, string> = {
  journal: "article",
  conference: "inproceedings",
  preprint: "misc",
  "under-review": "unpublished",
};

/** Escapes LaTeX special characters in free-text fields. */
function escapeLatex(value: string): string {
  return value.replace(/([&%$#])/g, "\\$1");
}

export function toBibTeX(pub: Publication): string {
  const authors = pub.authors
    .map((author) => {
      const { given, family } = splitName(author);
      return given.length ? `${family}, ${given.join(" ")}` : family;
    })
    .join(" and ");

  const venueField: [string, string] =
    pub.type === "journal"
      ? ["journal", escapeLatex(pub.venue)]
      : pub.type === "conference"
        ? ["booktitle", escapeLatex(pub.venue)]
        : pub.type === "preprint"
          ? ["howpublished", escapeLatex(pub.venue)]
          : ["note", `Under review`];

  const fields: [string, string | undefined][] = [
    ["author", escapeLatex(authors)],
    // Double braces preserve capitalisation of the title.
    ["title", `{${escapeLatex(pub.title)}}`],
    venueField,
    ["year", String(pub.year)],
    ["volume", pub.volume],
    ["number", pub.issue],
    ["pages", pub.pages?.replace(/\s*[-–]\s*/, "--")],
    ["publisher", pub.publisher && escapeLatex(pub.publisher)],
    ["doi", pub.doi],
    ["url", pub.url ?? (pub.doi ? doiUrl(pub.doi) : undefined)],
  ];

  const body = fields
    .filter((field): field is [string, string] => Boolean(field[1]))
    .map(([key, value]) => `  ${key.padEnd(12)} = {${value}}`)
    .join(",\n");

  return `@${BIBTEX_TYPES[pub.type]}{${pub.id},\n${body}\n}`;
}

export function toBibTeXFile(pubs: Publication[]): string {
  return `${pubs.map(toBibTeX).join("\n\n")}\n`;
}

// ---------------------------------------------------------------------------
// APA 7th edition
// ---------------------------------------------------------------------------

/** "Ayesha Siddiqui" → "Siddiqui, A." ; "Ali Raza Khan" → "Khan, A. R." */
function apaAuthor(author: string): string {
  const { given, family } = splitName(author);
  const initials = given.map((name) => `${name.replace(/\./g, "")[0]?.toUpperCase()}.`).join(" ");
  return initials ? `${family}, ${initials}` : family;
}

function apaAuthorList(authors: string[]): string {
  const names = authors.map(apaAuthor);
  if (names.length === 1) return names[0];
  if (names.length === 2) return `${names[0]}, & ${names[1]}`;
  if (names.length <= 20) return `${names.slice(0, -1).join(", ")}, & ${names[names.length - 1]}`;
  // APA 7: first 19 authors, an ellipsis, then the final author.
  return `${names.slice(0, 19).join(", ")}, . . . ${names[names.length - 1]}`;
}

/** Adds a full stop unless the text already ends with terminal punctuation. */
function sentence(text: string): string {
  return /[.?!]$/.test(text) ? text : `${text}.`;
}

export function toAPA(pub: Publication): string {
  const authors = apaAuthorList(pub.authors);
  const authorsPart = authors.endsWith(".") ? authors : `${authors}.`;
  const pages = pub.pages?.replace(/\s*[-–]\s*/, "–");
  const link = pub.doi ? doiUrl(pub.doi) : pub.url;
  const parts: string[] = [`${authorsPart} (${pub.year}).`];

  switch (pub.type) {
    case "journal": {
      let source = pub.venue;
      if (pub.volume) source += `, ${pub.volume}`;
      if (pub.issue) source += `(${pub.issue})`;
      if (pages) source += `, ${pages}`;
      parts.push(sentence(pub.title), `${source}.`);
      break;
    }
    case "conference":
      parts.push(sentence(pub.title), `In ${pub.venue}${pages ? ` (pp. ${pages})` : ""}.`);
      if (pub.publisher) parts.push(sentence(pub.publisher));
      break;
    case "preprint":
      parts.push(`${pub.title} [Preprint].`, sentence(pub.venue));
      break;
    case "under-review":
      parts.push(`${pub.title} [Manuscript submitted for publication].`);
      break;
  }

  if (link) parts.push(link);
  return parts.join(" ");
}

/** Count of publications per type. */
export function countByType(pubs: Publication[]): Record<PublicationType, number> {
  const counts: Record<PublicationType, number> = { journal: 0, conference: 0, preprint: 0, "under-review": 0 };
  for (const pub of pubs) counts[pub.type] += 1;
  return counts;
}

/** "3 journal papers · 2 conference papers · 1 under review" (zero counts omitted). */
export function publicationSummary(pubs: Publication[]): string {
  const c = countByType(pubs);
  const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
  return [
    c.journal && plural(c.journal, "journal paper"),
    c.conference && plural(c.conference, "conference paper"),
    c.preprint && plural(c.preprint, "preprint"),
    c["under-review"] && `${c["under-review"]} under review`,
  ]
    .filter(Boolean)
    .join(" · ");
}
