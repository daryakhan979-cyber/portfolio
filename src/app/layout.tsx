import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import { BackToTop } from "@/components/layout/BackToTop";
import { CommandPaletteLoader } from "@/components/layout/CommandPaletteLoader";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Providers } from "@/components/layout/Providers";
import { JsonLd } from "@/components/ui/JsonLd";
import { personal, researchStatement } from "@/data/profile";
import { personJsonLd } from "@/lib/jsonld";
import { OG_ALT, OG_SIZE } from "@/lib/og";
import { absoluteUrl, asset, siteUrl } from "@/lib/site";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const description = `${personal.title}. ${personal.tagline}`;
const ogImage = { url: absoluteUrl("/og-image.png"), ...OG_SIZE, alt: OG_ALT, type: "image/png" };

export const metadata: Metadata = {
  metadataBase: new URL(new URL(siteUrl).origin),
  icons: {
    icon: [{ url: asset("/favicon-32.png"), sizes: "32x32", type: "image/png" }],
    apple: [{ url: asset("/apple-touch-icon.png"), sizes: "180x180", type: "image/png" }],
  },
  title: { default: `${personal.name} — ${personal.title}`, template: `%s · ${personal.name}` },
  description,
  authors: [{ name: personal.name, url: absoluteUrl("/") }],
  keywords: [personal.name, ...researchStatement.interests, "academic portfolio", "CV", "publications"],
  alternates: { canonical: absoluteUrl("/") },
  openGraph: {
    type: "profile",
    url: absoluteUrl("/"),
    siteName: personal.name,
    title: `${personal.name} — ${personal.title}`,
    description,
    locale: "en_GB",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${personal.name} — ${personal.title}`,
    description,
    images: [ogImage],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

/** If JavaScript is off, show content that would otherwise wait for the fade-in animation. */
const noScriptCss = `[style*="opacity:0"]{opacity:1!important;transform:none!important}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`dark ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: noScriptCss }} />
        </noscript>
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only z-[100] rounded-md bg-primary px-4 py-2 text-primary-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Providers>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
          <BackToTop />
          <CommandPaletteLoader />
        </Providers>
        <JsonLd data={personJsonLd()} />
      </body>
    </html>
  );
}
