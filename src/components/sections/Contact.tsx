import { Copy, Mail, MapPin, Phone } from "lucide-react";
import { personal } from "@/data/profile";
import { CopyButton } from "../ui/CopyButton";
import { FadeIn } from "../ui/FadeIn";
import { Section } from "../ui/Section";
import { SocialLinks } from "../ui/SocialLinks";
import { ContactForm } from "./ContactForm";

export function Contact({ alt }: { alt?: boolean }) {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Get in touch"
      intro="I welcome enquiries from prospective supervisors, scholarship committees and research collaborators."
      alt={alt}
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <FadeIn>
          <ul className="space-y-5">
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm text-muted">Email</p>
                <div className="flex items-center gap-1">
                  <a href={`mailto:${personal.email}`} className="font-medium break-all text-ink hover:text-accent">
                    {personal.email}
                  </a>
                  <CopyButton
                    text={personal.email}
                    successMessage="Email address copied"
                    ariaLabel="Copy email address"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-muted hover:bg-surface-2 hover:text-accent"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  </CopyButton>
                </div>
              </div>
            </li>
            {personal.phone && (
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-sm text-muted">Phone / WhatsApp</p>
                  <a href={`tel:${personal.phone.replace(/\s/g, "")}`} className="font-medium text-ink hover:text-accent">
                    {personal.phone}
                  </a>
                </div>
              </li>
            )}
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="text-sm text-muted">Location</p>
                <p className="font-medium text-ink">{personal.location}</p>
              </div>
            </li>
          </ul>
          <SocialLinks className="mt-6 -ml-2.5" />
        </FadeIn>
        <FadeIn delay={0.1}>
          <ContactForm email={personal.email} formspreeId={personal.formspreeId} />
        </FadeIn>
      </div>
    </Section>
  );
}
