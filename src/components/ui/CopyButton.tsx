"use client";

import { Copy } from "lucide-react";
import type { ReactNode } from "react";
import { copyText } from "@/lib/clipboard";
import { useToast } from "./Toast";

interface CopyButtonProps {
  text: string;
  /** Toast shown after a successful copy, e.g. "BibTeX copied". */
  successMessage: string;
  children?: ReactNode;
  /** Accessible label when the button only shows an icon. */
  ariaLabel?: string;
  className?: string;
}

export function CopyButton({ text, successMessage, children, ariaLabel, className = "btn btn-outline btn-sm" }: CopyButtonProps) {
  const notify = useToast();

  async function handleCopy() {
    const ok = await copyText(text);
    notify(ok ? successMessage : "Copy failed — please copy manually");
  }

  return (
    <button type="button" onClick={handleCopy} aria-label={ariaLabel} className={className}>
      {children ?? <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
    </button>
  );
}
