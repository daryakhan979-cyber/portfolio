"use client";

import { AnimatePresence, m } from "framer-motion";
import { CalendarDays, ChevronDown, MapPin } from "lucide-react";
import { useId, useState } from "react";
import type { Experience } from "@/types/profile";
import { Badge } from "../ui/Badge";

interface ExperienceCardProps {
  item: Experience;
  /** Pre-formatted on the server so the date maths runs once, at build time. */
  range: string;
  duration: string;
  defaultOpen: boolean;
}

/** Expandable experience card. The current role starts expanded. */
export function ExperienceCard({ item, range, duration, defaultOpen }: ExperienceCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <article className="card-static">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold">{item.role}</h3>
          <p className="mt-1 font-medium text-text">{item.organisation}</p>
        </div>
        <div className="flex flex-wrap gap-2 sm:justify-end">
          {!item.end && <Badge variant="accent">Present</Badge>}
          {item.employmentType && <Badge variant="outline">{item.employmentType}</Badge>}
        </div>
      </div>

      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
        <li className="flex items-center gap-1.5">
          <CalendarDays className="h-4 w-4" aria-hidden="true" />
          {range} · <span className="font-medium text-text">{duration}</span>
        </li>
        <li className="flex items-center gap-1.5">
          <MapPin className="h-4 w-4" aria-hidden="true" />
          {item.location}
        </li>
      </ul>

      {item.summary && <p className="mt-3 text-sm leading-relaxed">{item.summary}</p>}

      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id={panelId}
            key="details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed marker:text-accent">
              {item.achievements.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
          </m.div>
        )}
      </AnimatePresence>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <ul className="flex flex-wrap gap-1.5" aria-label="Skills used">
          {item.tags.map((tag) => (
            <li key={tag}>
              <Badge>{tag}</Badge>
            </li>
          ))}
        </ul>
        {item.achievements.length > 0 && (
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={panelId}
            className="btn btn-ghost btn-sm text-accent"
          >
            {open ? "Hide achievements" : `Show ${item.achievements.length} achievements`}
            <ChevronDown
              className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>
        )}
      </div>
    </article>
  );
}
