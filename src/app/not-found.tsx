import { ArrowLeft, FileText } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="main" className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-7xl font-semibold text-accent sm:text-8xl">404</p>
      <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">This page could not be found</h1>
      <p className="mt-3 max-w-md text-muted">
        The link may be outdated, or the page may have moved. Everything you need is on the main portfolio.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to portfolio
        </Link>
        <Link href="/cv/" className="btn btn-outline">
          <FileText className="h-4 w-4" aria-hidden="true" />
          View CV
        </Link>
      </div>
    </main>
  );
}
