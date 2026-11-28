import type { ReactNode } from "react";

export type BadgeVariant = "neutral" | "primary" | "accent" | "gold" | "outline";

const VARIANTS: Record<BadgeVariant, string> = {
  neutral: "bg-surface-2 text-text",
  primary: "bg-primary text-primary-fg",
  accent: "bg-accent-soft text-accent",
  gold: "bg-gold-soft text-gold",
  outline: "border border-border text-muted",
};

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({ children, variant = "neutral", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
