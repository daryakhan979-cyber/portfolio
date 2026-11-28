"use client";

import { Command } from "cmdk";
import { BookOpen, Copy, Download, FileText, Hash, Home, Library, SunMoon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { personal, publications } from "@/data/profile";
import { copyText } from "@/lib/clipboard";
import { sectionLinks } from "@/lib/sections";
import { asset } from "@/lib/site";
import { getTheme, setTheme } from "@/lib/theme";
import { useToast } from "../ui/Toast";
import { OPEN_PALETTE_EVENT } from "./Navbar";

/** Ctrl/Cmd + K palette to jump to any section, page or publication. */
export function CommandPalette({ initialOpen = false }: { initialOpen?: boolean }) {
  const [open, setOpen] = useState(initialOpen);
  const router = useRouter();
  const pathname = usePathname();
  const notify = useToast();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, []);

  function goToSection(id: string) {
    setOpen(false);
    const element = pathname === "/" ? document.getElementById(id) : null;
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    } else {
      router.push(`/#${id}`);
    }
  }

  function goTo(href: string) {
    setOpen(false);
    router.push(href);
  }

  const iconClass = "h-4 w-4 shrink-0 text-muted";

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command palette"
      overlayClassName="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
      contentClassName="fixed left-1/2 top-[10vh] z-[61] w-[min(40rem,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-lg border border-border bg-surface shadow-2xl"
    >
      <Command.Input
        placeholder="Jump to a section, page or publication…"
        className="w-full border-b border-border bg-transparent px-4 py-4 text-base text-ink placeholder:text-muted focus:outline-none"
      />
      <Command.List className="max-h-[60vh] overflow-y-auto p-2">
        <Command.Empty className="px-3 py-6 text-center text-sm text-muted">No results found.</Command.Empty>

        <Command.Group heading="Sections">
          {sectionLinks.map(({ id, label }) => (
            <Command.Item key={id} value={`section ${label}`} onSelect={() => goToSection(id)}>
              <Hash className={iconClass} aria-hidden="true" />
              {label}
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Pages">
          <Command.Item value="page home" onSelect={() => goTo("/")}>
            <Home className={iconClass} aria-hidden="true" />
            Home
          </Command.Item>
          <Command.Item value="page printable cv curriculum vitae" onSelect={() => goTo("/cv/")}>
            <FileText className={iconClass} aria-hidden="true" />
            Printable CV
          </Command.Item>
          {publications.length > 0 && (
            <Command.Item value="page all publications" onSelect={() => goTo("/publications/")}>
              <Library className={iconClass} aria-hidden="true" />
              All publications
            </Command.Item>
          )}
        </Command.Group>

        {publications.length > 0 && (
          <Command.Group heading="Publications">
            {publications.map((pub) => (
              <Command.Item
                key={pub.id}
                value={`publication ${pub.title} ${pub.venue} ${pub.year}`}
                onSelect={() => goTo(`/publications/#pub-${pub.id}`)}
              >
                <BookOpen className={iconClass} aria-hidden="true" />
                <span className="truncate">{pub.title}</span>
                <span className="ml-auto shrink-0 text-xs text-muted">{pub.year}</span>
              </Command.Item>
            ))}
          </Command.Group>
        )}

        <Command.Group heading="Actions">
          <Command.Item
            value="action copy email address"
            onSelect={async () => {
              setOpen(false);
              notify((await copyText(personal.email)) ? "Email address copied" : "Copy failed");
            }}
          >
            <Copy className={iconClass} aria-hidden="true" />
            Copy email address
          </Command.Item>
          <Command.Item
            value="action download cv pdf"
            onSelect={() => {
              setOpen(false);
              window.open(asset(personal.cvPdf), "_blank", "noopener");
            }}
          >
            <Download className={iconClass} aria-hidden="true" />
            Download CV (PDF)
          </Command.Item>
          <Command.Item
            value="action toggle dark light theme"
            onSelect={() => {
              setTheme(getTheme() === "dark" ? "light" : "dark");
              setOpen(false);
            }}
          >
            <SunMoon className={iconClass} aria-hidden="true" />
            Toggle dark / light mode
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
