import { ImageResponse } from "next/og";
import { personal, researchStatement } from "@/data/profile";
import { getInitials } from "./site";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = `${personal.name} — ${personal.title}`;

/** Social-share card (Open Graph / Twitter) showing name, title and research interests. */
export function renderOgImage(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(circle at 80% 20%, rgba(13,202,240,0.28), transparent 45%), radial-gradient(circle at 15% 90%, rgba(11,94,215,0.3), transparent 45%), #000000",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 20,
              background: "#0dcaf0",
              color: "#000000",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 38,
              fontWeight: 700,
            }}
          >
            {getInitials(personal.name)}
          </div>
          <div style={{ fontSize: 24, letterSpacing: 6, color: "#a6adb4", textTransform: "uppercase" }}>
            Academic Portfolio
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 80, fontWeight: 700, lineHeight: 1.05 }}>{personal.name}</div>
          <div style={{ fontSize: 34, color: "#e9ecef", marginTop: 20 }}>{personal.title}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#ffc107" }}>
          {researchStatement.interests.slice(0, 3).join("  ·  ")}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}

/** Square monogram used for the favicon and Apple touch icon. */
export function renderIcon(size: number): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#000000",
          color: "#0dcaf0",
          borderRadius: size > 64 ? 0 : size / 5,
          fontSize: size * 0.46,
          fontWeight: 700,
        }}
      >
        {getInitials(personal.name)}
      </div>
    ),
    { width: size, height: size },
  );
}
