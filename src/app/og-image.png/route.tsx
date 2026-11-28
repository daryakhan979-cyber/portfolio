import { renderOgImage } from "@/lib/og";

// Emitted at build time as /og-image.png (a real .png so static hosts send the right Content-Type).
export const dynamic = "force-static";

export function GET() {
  return renderOgImage();
}
