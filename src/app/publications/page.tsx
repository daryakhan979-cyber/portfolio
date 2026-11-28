import { ArrowLeft, Download } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicationsExplorer } from "@/components/publications/PublicationsExplorer";
import { JsonLd } from "@/components/ui/JsonLd";
import { personal, publications } from "@/data/profile";
import { publicationSummary } from "@/lib/citations";
import { scholarlyArticleJsonLd } from "@/lib/jsonld";
import { absoluteUrl, asset } from "@/lib/site";

export const metadata: Metadata = {
  title: "Publications",
  description: `Full list of publications by ${personal.name}: ${publicationSummary(publications)}.`,
  alternates: { canonical: absoluteUrl("/publications/") },
  openGraph: { url: absoluteUrl("/publications/") },
};

export default function PublicationsPage() {
  if (!publications.length) notFound();

  return (
    <main id="main" className="container-page py-12 sm:py-16">
      <Link href="/#publications" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to portfolio
      </Link>
      <header className="mt-6 mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Research output</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Publications</h1>
        </div>
        <a href={asset("/publications.bib")} download="publications.bib" className="btn btn-primary">
          <Download className="h-4 w-4" aria-hidden="true" />
          Download all as .bib
        </a>
      </header>
      <PublicationsExplorer publications={publications} ownerNames={[personal.name, ...personal.nameVariants]} groupByYear />
      <JsonLd data={publications.map(scholarlyArticleJsonLd)} />
    </main>
  );
}
