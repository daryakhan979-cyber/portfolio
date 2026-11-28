/**
 * npm run check-links
 *
 * Tests every DOI, publication, certificate-verification, project and social URL
 * in src/data/profile.ts and reports the broken ones. Exits with code 1 if any fail.
 */
import { certifications, personal, projects, publications, socialLinks } from "../src/data/profile";
import { doiUrl } from "../src/lib/citations";

interface LinkToCheck {
  label: string;
  url: string;
}

type Outcome = "ok" | "warn" | "broken";

interface Result extends LinkToCheck {
  outcome: Outcome;
  detail: string;
}

const TIMEOUT_MS = 15_000;
const CONCURRENCY = 6;
const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36 portfolio-link-checker",
  Accept: "text/html,application/xhtml+xml,application/pdf;q=0.9,*/*;q=0.8",
};

function collectLinks(): LinkToCheck[] {
  const links: LinkToCheck[] = [];
  for (const pub of publications) {
    if (pub.doi) links.push({ label: `DOI — ${pub.title}`, url: doiUrl(pub.doi) });
    if (pub.url) links.push({ label: `URL — ${pub.title}`, url: pub.url });
    if (pub.pdf?.startsWith("http")) links.push({ label: `PDF — ${pub.title}`, url: pub.pdf });
  }
  for (const cert of certifications) {
    if (cert.verifyUrl) links.push({ label: `Verify — ${cert.name}`, url: cert.verifyUrl });
  }
  for (const project of projects) {
    if (project.repo) links.push({ label: `Repo — ${project.name}`, url: project.repo });
    if (project.live) links.push({ label: `Live — ${project.name}`, url: project.live });
  }
  for (const [network, url] of Object.entries(socialLinks)) {
    if (url) links.push({ label: `Profile — ${network}`, url });
  }
  links.push({ label: "Live site", url: personal.siteUrl });
  return links;
}

async function request(url: string, method: "HEAD" | "GET"): Promise<Response> {
  return fetch(url, { method, headers: HEADERS, redirect: "follow", signal: AbortSignal.timeout(TIMEOUT_MS) });
}

async function check(link: LinkToCheck): Promise<Result> {
  try {
    let response = await request(link.url, "HEAD");
    // Many servers reject HEAD; retry with GET before judging.
    if (response.status >= 400) response = await request(link.url, "GET");
    const status = response.status;
    if (status < 400) return { ...link, outcome: "ok", detail: String(status) };
    // LinkedIn (999), Scholar/ResearchGate (403/429) often block automated checks — open these by hand.
    if ([401, 403, 429, 999].includes(status)) {
      return { ...link, outcome: "warn", detail: `${status} — site blocks bots, check manually` };
    }
    return { ...link, outcome: "broken", detail: String(status) };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { ...link, outcome: "broken", detail: message };
  }
}

async function main() {
  const links = collectLinks();
  console.log(`Checking ${links.length} links…\n`);

  const results: Result[] = [];
  let next = 0;
  async function worker() {
    while (next < links.length) {
      const link = links[next++];
      const result = await check(link);
      results.push(result);
      const icon = result.outcome === "ok" ? "✔" : result.outcome === "warn" ? "!" : "✖";
      console.log(`${icon} ${result.label}\n    ${result.url}  [${result.detail}]`);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  const broken = results.filter((r) => r.outcome === "broken");
  const warned = results.filter((r) => r.outcome === "warn");
  console.log(`\n${results.length - broken.length - warned.length} ok · ${warned.length} need a manual check · ${broken.length} broken`);

  if (broken.length) {
    console.log("\nBroken links:");
    for (const r of broken) console.log(`  ✖ ${r.label}: ${r.url} [${r.detail}]`);
    process.exitCode = 1;
  }
}

void main();
