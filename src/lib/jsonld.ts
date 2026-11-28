/**
 * schema.org structured data so search engines understand who you are and what you published.
 */
import { education, personal, researchStatement, socialLinks } from "@/data/profile";
import type { Publication } from "@/types/profile";
import { doiUrl, splitName } from "./citations";
import { absoluteUrl, asset, siteUrl } from "./site";

type JsonLdValue = string | number | boolean | null | JsonLdValue[] | { [key: string]: JsonLdValue | undefined };
export type JsonLdObject = { [key: string]: JsonLdValue | undefined };

export function personJsonLd(): JsonLdObject {
  const { given, family } = splitName(personal.name);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.name,
    givenName: given.join(" "),
    familyName: family,
    jobTitle: personal.title,
    description: personal.tagline,
    url: absoluteUrl("/"),
    image: `${new URL(siteUrl).origin}${asset(personal.photo)}`,
    email: `mailto:${personal.email}`,
    address: { "@type": "PostalAddress", addressLocality: personal.location },
    worksFor: { "@type": "Organization", name: personal.organisation },
    alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.institution })),
    knowsAbout: researchStatement.interests,
    sameAs: Object.values(socialLinks).filter((url): url is string => Boolean(url)),
  };
}

export function scholarlyArticleJsonLd(pub: Publication): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: pub.title,
    name: pub.title,
    author: pub.authors.map((name) => ({ "@type": "Person", name })),
    datePublished: String(pub.year),
    isPartOf: { "@type": "Periodical", name: pub.venue },
    publisher: pub.publisher ? { "@type": "Organization", name: pub.publisher } : undefined,
    url: pub.doi ? doiUrl(pub.doi) : pub.url,
    identifier: pub.doi ? { "@type": "PropertyValue", propertyID: "DOI", value: pub.doi } : undefined,
    creativeWorkStatus: pub.type === "under-review" ? "Draft" : "Published",
  };
}
