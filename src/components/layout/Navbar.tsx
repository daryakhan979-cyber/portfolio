"use client";

import { AnimatePresence, m } from "framer-motion";
import { Download, FileText, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { personal } from "@/data/profile";
import { sectionLinks } from "@/lib/sections";
import { asset, getInitials } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

/** Event other components dispatch to open the command palette. */
export const OPEN_PALETTE_EVENT = "open-command-palette";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Shadow under the bar once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in the middle of the viewport.
  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) setActiveId(id);
          else setActiveId((current) => (current === id ? "" : current));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const { id } of sectionLinks) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [isHome]);

  // Drawer: lock page scroll, focus the first link, close on Escape.
  useEffect(() => {
    if (!drawerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawerRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  const currentId = isHome ? activeId : "";
  const linkClass = (id: string) =>
    `rounded-md px-2.5 py-2 text-sm font-medium transition-colors ${
      currentId === id ? "text-accent" : "text-text hover:text-ink"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 border-b border-border/70 bg-nav shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-md transition-colors print:hidden ${
        scrolled ? "bg-bg/80" : ""
      }`}
    >
      <nav aria-label="Main" className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 rounded-md" aria-label={`${personal.name} — home`}>
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-accent font-display text-sm font-bold text-accent"
          >
            {getInitials(personal.name)}
          </span>
          {/* Hidden at xl, where the full link row needs the room. */}
          <span className="hidden font-display text-lg font-semibold whitespace-nowrap text-ink sm:inline xl:hidden 2xl:inline">
            {personal.name}
          </span>
        </Link>

        <ul className="hidden items-center xl:flex">
          {sectionLinks
            .filter((s) => s.primary)
            .map(({ id, label }) => (
              <li key={id}>
                <Link href={`/#${id}`} className={linkClass(id)} aria-current={currentId === id ? "true" : undefined}>
                  {label}
                </Link>
              </li>
            ))}
          <li>
            <Link
              href="/cv/"
              className={`rounded-md px-2.5 py-2 text-sm font-medium ${pathname.startsWith("/cv") ? "text-accent" : "text-text hover:text-ink"}`}
            >
              CV
            </Link>
          </li>
        </ul>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
            className="hidden items-center gap-2 rounded-md border border-border px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-ink md:inline-flex"
            aria-label="Open command palette (Ctrl+K)"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <kbd className="rounded border border-border px-1.5 font-sans text-[10px] whitespace-nowrap">Ctrl K</kbd>
          </button>
          <a href={asset(personal.cvPdf)} download className="btn btn-outline btn-sm ml-2 hidden py-2 lg:inline-flex">
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download CV
          </a>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink hover:bg-surface-2 md:hidden"
            aria-label="Search sections and publications"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </button>
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink hover:bg-surface-2 xl:hidden"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-drawer"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <m.div
              key="overlay"
              className="fixed inset-0 z-50 bg-black/40 xl:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              aria-hidden="true"
            />
            <m.div
              key="drawer"
              id="mobile-drawer"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              className="fixed inset-y-0 right-0 z-50 flex h-dvh w-[min(20rem,85vw)] flex-col border-l border-border bg-surface shadow-2xl xl:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25 }}
            >
              <div className="flex h-16 items-center justify-between border-b border-border px-4">
                <span className="font-display text-lg font-semibold text-ink">Menu</span>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink hover:bg-surface-2"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <ul className="flex-1 overflow-y-auto p-3">
                {sectionLinks.map(({ id, label }) => (
                  <li key={id}>
                    <Link
                      href={`/#${id}`}
                      onClick={() => setDrawerOpen(false)}
                      className={`block rounded-lg px-3 py-2.5 text-base ${
                        currentId === id ? "bg-accent-soft text-accent" : "text-text hover:bg-surface-2"
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="border-t border-border p-3">
                <Link href="/cv/" onClick={() => setDrawerOpen(false)} className="btn btn-primary w-full">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Printable CV
                </Link>
              </div>
            </m.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
