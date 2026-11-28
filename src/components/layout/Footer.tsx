import Link from "next/link";
import { personal } from "@/data/profile";
import { BUILD_DATE } from "@/lib/site";
import { SocialLinks } from "../ui/SocialLinks";

const lastUpdated = BUILD_DATE.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-alt print:hidden">
      <div className="container-page flex flex-col items-center justify-between gap-4 py-8 text-sm text-muted md:flex-row">
        <div className="text-center md:text-left">
          <p>
            © {BUILD_DATE.getFullYear()} {personal.name}
          </p>
          <p className="mt-1">
            Last updated: <time dateTime={BUILD_DATE.toISOString()}>{lastUpdated}</time> ·{" "}
            <Link href="/cv/" className="underline-offset-4 hover:text-accent hover:underline">
              Printable CV
            </Link>
          </p>
        </div>
        <SocialLinks />
      </div>
    </footer>
  );
}
