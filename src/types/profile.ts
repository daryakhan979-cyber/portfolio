/**
 * Type definitions for every piece of content on the site.
 * The content itself lives in `src/data/profile.ts` — edit that file, not this one.
 */

/** A month as "YYYY-MM" (e.g. "2023-09"), or a bare year ("2023"). */
export type YearMonth = string;

export interface Personal {
  /** Your name exactly as it appears on your passport, CV and papers. */
  name: string;
  /** Other spellings used in author lists (e.g. "A. Ahmed"). Used to bold your name in citations. */
  nameVariants: string[];
  title: string;
  /** One-line value proposition shown under your title. */
  tagline: string;
  position: string;
  organisation: string;
  location: string;
  email: string;
  phone?: string;
  /** Path inside /public, e.g. "/images/profile.jpg". */
  photo: string;
  /** Path inside /public, e.g. "/cv.pdf". */
  cvPdf: string;
  /** Full public URL of the deployed site, including any repo sub-path, without a trailing slash. */
  siteUrl: string;
  /** Formspree form ID (the part after /f/). Leave empty to fall back to a mailto: link. */
  formspreeId?: string;
  /** Short bio, one string per paragraph. */
  bio: string[];
}

export interface ResearchStatement {
  /** Degree you are applying for, e.g. "PhD". */
  degree: string;
  field: string;
  /** 3–6 keywords. The first three cycle in the hero's typing animation. */
  interests: string[];
  /** Research statement / motivation, one string per paragraph. */
  statement: string[];
}

export interface TargetProgramme {
  name: string;
  degree: string;
  destination: string;
  /** e.g. "Applying 2027 intake". */
  status?: string;
}

export interface Education {
  degree: string;
  institution: string;
  location?: string;
  start: YearMonth;
  /** Omit if still studying. */
  end?: YearMonth;
  cgpa?: number;
  cgpaScale?: number;
  /** Use for non-CGPA grades, e.g. "First Class Honours" or "A-Levels: 3A*". */
  grade?: string;
  thesisTitle?: string;
  supervisor?: string;
  highlights?: string[];
}

export interface Experience {
  role: string;
  organisation: string;
  location: string;
  start: YearMonth;
  /** Omit for your current role — it gets a "Present" badge. */
  end?: YearMonth;
  employmentType?: string;
  summary?: string;
  /** 3–5 bullets, ideally with numbers. */
  achievements: string[];
  tags: string[];
}

export type PublicationType = "journal" | "conference" | "preprint" | "under-review";

export interface Publication {
  /** Unique citation key, also used as the BibTeX key (e.g. "ahmed2024federated"). */
  id: string;
  /** Full names in "First Last" order, in the order they appear on the paper. */
  authors: string[];
  title: string;
  /** Journal, conference, or preprint server name. */
  venue: string;
  year: number;
  type: PublicationType;
  volume?: string;
  issue?: string;
  pages?: string;
  publisher?: string;
  /** DOI without the https://doi.org/ prefix, e.g. "10.1109/ACCESS.2024.1234567". */
  doi?: string;
  url?: string;
  /** Link to a PDF (external URL or a path inside /public). */
  pdf?: string;
  /** e.g. ["Scopus", "WoS"]. */
  indexing?: string[];
  /** Pakistan HEC journal category, e.g. "W", "X", "Y". */
  hecCategory?: string;
  impactFactor?: number;
}

export interface Certification {
  name: string;
  issuer: string;
  date: YearMonth;
  credentialId?: string;
  verifyUrl?: string;
  /** Free text used for filtering, e.g. "Cloud", "AI/ML", "Development", "Teaching". */
  category: string;
  /** Optional logo path inside /public. If omitted the issuer's initial is shown. */
  logo?: string;
}

export interface Project {
  name: string;
  description: string;
  tech: string[];
  repo?: string;
  live?: string;
}

export interface Teaching {
  course: string;
  role: string;
  institution: string;
  /** e.g. "Fall 2021, Spring 2022". */
  terms: string;
  details?: string;
}

export interface Award {
  title: string;
  body: string;
  year: number;
  detail?: string;
}

export interface ScoreBreakdown {
  label: string;
  score: string;
}

export interface TestScore {
  test: string;
  /** Overall score as written on the report, e.g. "7.5" or "318". */
  overall: string;
  /** Optional maximum, shown as "/ 9". */
  outOf?: string;
  date: YearMonth;
  breakdown?: ScoreBreakdown[];
  /** Show this score in the Quick View strip. Defaults to the first score in the list. */
  showInQuickView?: boolean;
}

export interface Language {
  name: string;
  /** e.g. "Native", "C1 — Professional". */
  level: string;
}

export interface Leadership {
  role: string;
  organisation: string;
  /** Free text, e.g. "2019 – 2021". */
  period: string;
  description: string;
}

export interface Referee {
  name: string;
  title: string;
  institution: string;
  relationship?: string;
  /** Hidden behind an "Available on request" toggle by default. */
  email?: string;
  phone?: string;
}

/** Skill groups, e.g. { "Programming": ["Python", "TypeScript"] }. */
export type Skills = Record<string, string[]>;

export interface SocialLinks {
  googleScholar?: string;
  orcid?: string;
  researchGate?: string;
  linkedin?: string;
  github?: string;
}
