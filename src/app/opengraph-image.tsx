import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "Sai Krishna Paila — Software Engineer & Creative Technologist";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const OG_TOKENS = {
  paper: "rgb(9, 18, 12)",
  ink: "rgb(247, 244, 238)",
  inkSoft: "rgb(212, 221, 214)",
  muted: "rgb(165, 181, 170)",
  accent: "rgb(244, 162, 97)",
  border: "1px solid rgba(247, 244, 238, 0.14)",
  bloom:
    "radial-gradient(circle at 86% 18%, rgba(244, 162, 97, 0.22), transparent 52%)",
} as const;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: OG_TOKENS.paper,
          backgroundImage: OG_TOKENS.bloom,
          color: OG_TOKENS.ink,
          fontFamily: "system-ui, sans-serif",
          border: OG_TOKENS.border,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: OG_TOKENS.accent,
            fontWeight: 600,
          }}
        >
          <span>Sai Krishna Paila</span>
          <span style={{ color: OG_TOKENS.muted, fontWeight: 400 }}>
            New Delhi, India
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              color: OG_TOKENS.ink,
            }}
          >
            Software Engineer & Creative Technologist
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: OG_TOKENS.inkSoft,
              maxWidth: 940,
            }}
          >
            Full-stack web applications, AI automation systems, 3D animation
            pipelines and containerized backend infrastructure.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: OG_TOKENS.border,
            paddingTop: 24,
            fontSize: 20,
            color: OG_TOKENS.muted,
          }}
        >
          <span>Beyond Glyphs | CampxTask | UncertaCat</span>
          <span style={{ color: OG_TOKENS.accent }}>
            saikrishnaweb.vercel.app
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
