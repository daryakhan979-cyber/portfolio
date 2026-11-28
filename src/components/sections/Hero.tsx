import { Building2, Download, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import { personal, researchStatement, socialLinks } from "@/data/profile";
import { asset } from "@/lib/site";
import { GoogleScholarIcon } from "../ui/BrandIcons";
import { SocialLinks } from "../ui/SocialLinks";
import { TypingLine } from "./TypingLine";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden">
      {/* Decorative backdrop: soft cyan glows on black */}
      <div aria-hidden="true" className="hero-backdrop pointer-events-none absolute inset-0 -z-10" />
      <div className="container-page grid min-h-[calc(100svh-4rem)] items-center gap-6 py-10 sm:gap-10 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:py-24">
        <div className="order-2 lg:order-1">
          <p className="eyebrow">{personal.title}</p>
          <h1 id="hero-heading" className="text-5xl leading-[1.05] font-bold tracking-tight sm:text-6xl lg:text-7xl">
            {personal.name}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-text sm:text-xl">{personal.tagline}</p>

          {researchStatement.interests.length > 0 && (
            <p className="mt-4 min-h-[1.75rem] text-base text-muted sm:text-lg">
              Research focus: <TypingLine words={researchStatement.interests.slice(0, 3)} />
            </p>
          )}

          <ul className="mt-6 flex flex-col gap-2 text-sm text-muted sm:flex-row sm:flex-wrap sm:gap-x-6">
            <li className="flex items-center gap-2">
              <Building2 className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              {personal.position}, {personal.organisation}
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              {personal.location}
            </li>
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={asset(personal.cvPdf)} download className="btn btn-primary">
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>
            <a href="#contact" className="btn btn-outline">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact
            </a>
            {socialLinks.googleScholar && (
              <a
                href={socialLinks.googleScholar}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <GoogleScholarIcon className="h-4 w-4" />
                Google Scholar
              </a>
            )}
          </div>

          <SocialLinks className="mt-6 -ml-2.5" />
        </div>

        {/* Compact avatar on phones (keeps the name first on small screens), full portrait from tablet up. */}
        <div className="order-1 w-full max-w-[8rem] sm:mx-auto sm:max-w-xs lg:order-2 lg:max-w-sm">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-lg border-2 border-accent shadow-[0_0_40px_-6px_var(--accent)] sm:translate-x-3 sm:translate-y-3"
            />
            <Image
              src={asset(personal.photo)}
              alt={`Portrait of ${personal.name}`}
              width={640}
              height={640}
              priority
              sizes="(min-width: 1024px) 384px, (min-width: 640px) 320px, 128px"
              className="relative aspect-square w-full rounded-lg object-cover shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
