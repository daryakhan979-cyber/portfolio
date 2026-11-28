import { renderIcon } from "@/lib/og";

// Emitted at build time as /apple-touch-icon.png.
export const dynamic = "force-static";

export function GET() {
  return renderIcon(180);
}
