import { personal } from "@/data/profile";

/** Sub-path the site is served from ("" or e.g. "/portfolio"). Set at build time. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Public URL of the site without a trailing slash. */
export const siteUrl = personal.siteUrl.replace(/\/+$/, "");

/** Build date, frozen at build time — shown as "Last updated" in the footer. */
export const BUILD_DATE = new Date();

/**
 * Prefix a /public path with the base path. Needed for plain <a> and <img> tags
 * (next/link adds the base path automatically, next/image in unoptimized mode does not).
 */
export function asset(path: string): string {
  if (/^(https?:|mailto:|tel:)/.test(path)) return path;
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Absolute URL for a site path, e.g. absoluteUrl("/cv/"). */
export function absoluteUrl(path = "/"): string {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

/** "Asfandyar Ahmed" → "AA". */
export function getInitials(name: string): string {
  const parts = name.replace(/^(dr|prof)\.?\s+/i, "").trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return `${first}${last}`.toUpperCase();
}

/** True for external links (opened in a new tab). */
export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}
