"use client";

import { Eye, EyeOff, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { referees } from "@/data/profile";
import { FadeIn } from "../ui/FadeIn";
import { Section } from "../ui/Section";

/** Referees with contact details hidden behind a toggle ("Available on request" by default). */
export function Referees({ alt }: { alt?: boolean }) {
  const [revealed, setRevealed] = useState(false);
  if (!referees.length) return null;
  const hasContacts = referees.some((r) => r.email || r.phone);

  return (
    <Section id="referees" eyebrow="References" title="Referees" alt={alt}>
      {hasContacts && (
        <button
          type="button"
          onClick={() => setRevealed((value) => !value)}
          aria-pressed={revealed}
          className="btn btn-outline btn-sm mb-6"
        >
          {revealed ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
          {revealed ? "Hide contact details" : "Show contact details"}
        </button>
      )}
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {referees.map((referee) => (
          <li key={referee.name}>
            <FadeIn className="h-full">
              <article className="card-static h-full">
                <h3 className="text-lg font-semibold">{referee.name}</h3>
                <p className="mt-1 text-sm text-text">{referee.title}</p>
                <p className="text-sm text-muted">{referee.institution}</p>
                {referee.relationship && <p className="mt-2 text-xs font-medium text-accent">{referee.relationship}</p>}
                <div className="mt-4 border-t border-border pt-3 text-sm">
                  {revealed && (referee.email || referee.phone) ? (
                    <ul className="space-y-1">
                      {referee.email && (
                        <li className="flex items-center gap-2">
                          <Mail className="h-4 w-4 text-muted" aria-hidden="true" />
                          <a href={`mailto:${referee.email}`} className="break-all text-accent hover:underline">
                            {referee.email}
                          </a>
                        </li>
                      )}
                      {referee.phone && (
                        <li className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-muted" aria-hidden="true" />
                          {referee.phone}
                        </li>
                      )}
                    </ul>
                  ) : (
                    <p className="text-muted italic">Available on request</p>
                  )}
                </div>
              </article>
            </FadeIn>
          </li>
        ))}
      </ul>
    </Section>
  );
}
