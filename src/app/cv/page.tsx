import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import QRCode from "qrcode";
import type { ReactNode } from "react";
import { AuthorList } from "@/components/publications/AuthorList";
import {
  awards,
  certifications,
  education,
  experience,
  languages,
  leadership,
  personal,
  projects,
  publications,
  referees,
  researchStatement,
  skills,
  socialLinks,
  teaching,
  testScores,
} from "@/data/profile";
import { PUBLICATION_TYPE_LABELS, doiUrl } from "@/lib/citations";
import { formatRange, formatYearMonth, formatYearRange } from "@/lib/dates";
import { absoluteUrl } from "@/lib/site";
import { PrintButton } from "./PrintButton";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description: `Academic CV of ${personal.name} — ${personal.title}.`,
  alternates: { canonical: absoluteUrl("/cv/") },
  openGraph: { url: absoluteUrl("/cv/") },
};

/** Shortens a URL for display on paper ("https://www.linkedin.com/in/x" → "linkedin.com/in/x"). */
function displayUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

interface CvSectionProps {
  title: string;
  children: ReactNode;
  /** Start this section on a new printed page. */
  breakBefore?: boolean;
  /** Never split this (short) section across pages, so its heading isn't orphaned. */
  keepTogether?: boolean;
}

function CvSection({ title, children, breakBefore = false, keepTogether = false }: CvSectionProps) {
  return (
    <section className={`mt-7 ${breakBefore ? "print-break-before print:mt-0" : ""} ${keepTogether ? "avoid-break" : ""}`}>
      <h2 className="border-b-2 border-neutral-900 pb-1 font-display text-lg font-bold tracking-wide text-neutral-900 uppercase">
        {title}
      </h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

function Entry({ title, right, subtitle, children }: { title: ReactNode; right?: ReactNode; subtitle?: ReactNode; children?: ReactNode }) {
  return (
    <div className="avoid-break">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="font-sans text-[0.95rem] font-bold text-neutral-900">{title}</h3>
        {right && <span className="text-sm text-neutral-700">{right}</span>}
      </div>
      {subtitle && <p className="text-sm text-neutral-800 italic">{subtitle}</p>}
      {children}
    </div>
  );
}

export default async function CvPage() {
  const qrSvg = await QRCode.toString(personal.siteUrl, {
    type: "svg",
    margin: 0,
    errorCorrectionLevel: "M",
    color: { dark: "#000000", light: "#ffffff" },
  });
  const ownerNames = [personal.name, ...personal.nameVariants];
  const profileLinks = Object.entries(socialLinks).filter((entry): entry is [string, string] => Boolean(entry[1]));
  const sortedPubs = [...publications].sort((a, b) => b.year - a.year);
  const skillGroups = Object.entries(skills).filter(([, items]) => items.length > 0);

  return (
    <main id="main" className="py-8 sm:py-12 print:py-0">
      <div className="container-page max-w-4xl print:max-w-none print:px-0">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to portfolio
          </Link>
          <PrintButton />
        </div>

        {/* The CV sheet is always black-on-white ("paper"), in both themes and in print. */}
        <article className="rounded-lg border border-border bg-white p-6 text-[0.92rem] leading-relaxed text-neutral-900 shadow-sm sm:p-12 print:rounded-none print:border-0 print:p-0 print:shadow-none">
          <header className="flex items-start justify-between gap-6 border-b border-neutral-300 pb-5">
            <div className="min-w-0">
              <h1 className="font-display text-3xl font-bold text-neutral-900 sm:text-4xl">{personal.name}</h1>
              <p className="mt-1 text-base font-medium text-neutral-800">{personal.title}</p>
              <p className="mt-2 text-sm text-neutral-700">
                {personal.position}, {personal.organisation} · {personal.location}
              </p>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-0.5 text-sm text-neutral-800">
                <li>{personal.email}</li>
                {personal.phone && <li>{personal.phone}</li>}
                <li>{displayUrl(personal.siteUrl)}</li>
                {profileLinks.map(([key, url]) => (
                  <li key={key}>{displayUrl(url)}</li>
                ))}
              </ul>
            </div>
            <figure className="hidden shrink-0 text-center sm:block print:block">
              <div className="h-24 w-24" role="img" aria-label={`QR code linking to ${personal.siteUrl}`} dangerouslySetInnerHTML={{ __html: qrSvg }} />
              <figcaption className="mt-1 text-[10px] text-neutral-600">Scan for full portfolio</figcaption>
            </figure>
          </header>

          {researchStatement.interests.length > 0 && (
            <CvSection title="Research Interests">
              <p>{researchStatement.interests.join(" · ")}</p>
            </CvSection>
          )}

          {education.length > 0 && (
            <CvSection title="Education">
              {education.map((item) => (
                <Entry
                  key={`${item.degree}-${item.institution}`}
                  title={item.degree}
                  right={formatYearRange(item.start, item.end)}
                  subtitle={[item.institution, item.location].filter(Boolean).join(", ")}
                >
                  <ul className="mt-1 list-disc pl-5 text-sm">
                    {item.cgpa !== undefined && (
                      <li>
                        CGPA: {item.cgpa.toFixed(2)}
                        {item.cgpaScale ? ` / ${item.cgpaScale.toFixed(2)}` : ""}
                      </li>
                    )}
                    {item.grade && <li>{item.grade}</li>}
                    {item.thesisTitle && <li>Thesis: {item.thesisTitle}</li>}
                    {item.supervisor && <li>Supervisor: {item.supervisor}</li>}
                    {item.highlights?.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </Entry>
              ))}
            </CvSection>
          )}

          {experience.length > 0 && (
            <CvSection title="Professional & Research Experience">
              {experience.map((item) => (
                <Entry
                  key={`${item.role}-${item.organisation}`}
                  title={item.role}
                  right={formatRange(item.start, item.end)}
                  subtitle={`${item.organisation}, ${item.location}`}
                >
                  <ul className="mt-1 list-disc pl-5 text-sm">
                    {item.achievements.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </Entry>
              ))}
            </CvSection>
          )}

          {sortedPubs.length > 0 && (
            <CvSection title="Publications" breakBefore>
              <ol className="list-decimal space-y-2 pl-5 text-sm">
                {sortedPubs.map((pub) => (
                  <li key={pub.id} className="avoid-break">
                    <AuthorList authors={pub.authors} ownerNames={ownerNames} /> ({pub.year}). {pub.title}.{" "}
                    <em>{pub.venue}</em>
                    {pub.volume && `, ${pub.volume}`}
                    {pub.issue && `(${pub.issue})`}
                    {pub.pages && `, ${pub.pages}`}.{" "}
                    <span className="text-neutral-700">
                      [{PUBLICATION_TYPE_LABELS[pub.type]}
                      {pub.indexing?.length ? `; ${pub.indexing.join(", ")}` : ""}
                      {pub.hecCategory ? `; HEC ${pub.hecCategory}` : ""}
                      {pub.impactFactor !== undefined ? `; IF ${pub.impactFactor.toFixed(1)}` : ""}]
                    </span>
                    {pub.doi && <> {doiUrl(pub.doi)}</>}
                  </li>
                ))}
              </ol>
            </CvSection>
          )}

          {teaching.length > 0 && (
            <CvSection title="Teaching & Mentoring">
              {teaching.map((item) => (
                <Entry key={`${item.course}-${item.terms}`} title={item.course} right={item.terms} subtitle={`${item.role}, ${item.institution}`}>
                  {item.details && <p className="text-sm">{item.details}</p>}
                </Entry>
              ))}
            </CvSection>
          )}

          {certifications.length > 0 && (
            <CvSection title="Certifications" breakBefore>
              <ul className="list-disc space-y-1 pl-5 text-sm">
                {certifications.map((cert) => (
                  <li key={`${cert.name}-${cert.issuer}`} className="avoid-break">
                    <strong>{cert.name}</strong> — {cert.issuer}, {formatYearMonth(cert.date)}
                    {cert.credentialId && ` (ID: ${cert.credentialId})`}
                  </li>
                ))}
              </ul>
            </CvSection>
          )}

          {awards.length > 0 && (
            <CvSection title="Awards & Honours">
              <ul className="list-disc space-y-1 pl-5 text-sm">
                {[...awards]
                  .sort((a, b) => b.year - a.year)
                  .map((award) => (
                    <li key={`${award.title}-${award.year}`}>
                      <strong>{award.title}</strong>, {award.body} ({award.year}){award.detail && ` — ${award.detail}`}
                    </li>
                  ))}
              </ul>
            </CvSection>
          )}

          {(testScores.length > 0 || languages.length > 0) && (
            <CvSection title="Language Proficiency">
              <ul className="list-disc space-y-1 pl-5 text-sm">
                {testScores.map((score) => (
                  <li key={score.test}>
                    <strong>{score.test}</strong>: {score.overall}
                    {score.outOf && ` / ${score.outOf}`} ({formatYearMonth(score.date)})
                    {score.breakdown?.length ? ` — ${score.breakdown.map((b) => `${b.label} ${b.score}`).join(", ")}` : ""}
                  </li>
                ))}
                {languages.length > 0 && <li>{languages.map((l) => `${l.name} (${l.level})`).join("; ")}</li>}
              </ul>
            </CvSection>
          )}

          {skillGroups.length > 0 && (
            <CvSection title="Skills">
              <dl className="space-y-1 text-sm">
                {skillGroups.map(([group, items]) => (
                  <div key={group} className="flex flex-col sm:flex-row sm:gap-2">
                    <dt className="shrink-0 font-bold sm:w-52">{group}:</dt>
                    <dd>{items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </CvSection>
          )}

          {projects.length > 0 && (
            <CvSection title="Selected Projects">
              <ul className="list-disc space-y-1 pl-5 text-sm">
                {projects.map((project) => (
                  <li key={project.name} className="avoid-break">
                    <strong>{project.name}</strong> — {project.description} ({project.tech.join(", ")})
                    {project.repo && <> · {displayUrl(project.repo)}</>}
                  </li>
                ))}
              </ul>
            </CvSection>
          )}

          {leadership.length > 0 && (
            <CvSection title="Leadership & Volunteering" keepTogether>
              {leadership.map((item) => (
                <Entry key={`${item.role}-${item.organisation}`} title={item.role} right={item.period} subtitle={item.organisation}>
                  <p className="text-sm">{item.description}</p>
                </Entry>
              ))}
            </CvSection>
          )}

          {referees.length > 0 && (
            <CvSection title="Referees" keepTogether>
              <div className="grid gap-4 sm:grid-cols-2 print:grid-cols-2">
                {referees.map((referee) => (
                  <div key={referee.name} className="avoid-break text-sm">
                    <p className="font-bold">{referee.name}</p>
                    <p>{referee.title}</p>
                    <p>{referee.institution}</p>
                    <p className="text-neutral-700">{referee.email ?? "Contact details available on request"}</p>
                  </div>
                ))}
              </div>
            </CvSection>
          )}
        </article>
      </div>
    </main>
  );
}
