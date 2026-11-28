import { renderIcon } from "@/lib/og";

// Emitted at build time as /favicon-32.png — a monogram of your initials.
export const dynamic = "force-static";

export function GET() {
  return renderIcon(32);
}
