import type { ReactNode } from "react";

/** Vertical timeline wrapper — renders an ordered list with a guide line. */
export function Timeline({ children }: { children: ReactNode }) {
  return <ol className="relative ml-1.5 space-y-8 border-l-2 border-border">{children}</ol>;
}

interface TimelineItemProps {
  children: ReactNode;
  /** Highlights the dot, e.g. for a current role. */
  active?: boolean;
}

export function TimelineItem({ children, active = false }: TimelineItemProps) {
  return (
    <li className="relative pl-6 sm:pl-8">
      <span
        aria-hidden="true"
        className={`absolute top-6 -left-[9px] h-4 w-4 rounded-full border-4 border-bg ${
          active ? "bg-accent" : "bg-primary"
        }`}
      />
      {children}
    </li>
  );
}
