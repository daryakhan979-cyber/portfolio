import { publications } from "@/data/profile";
import { toBibTeXFile } from "@/lib/citations";

// Generated once at build time as a static file: /publications.bib
export const dynamic = "force-static";

export function GET() {
  return new Response(toBibTeXFile(publications), {
    headers: { "Content-Type": "application/x-bibtex; charset=utf-8" },
  });
}
