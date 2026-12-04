import { ImageResponse } from "next/og";
import { SITE } from "@/lib/constants";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isId = locale === "id";
  const headline = isId
    ? "Teknologi yang beneran kepake."
    : "Technology that actually gets used.";
  const sub = isId
    ? "Konsultan Digital & AI Strategist sejak 2008"
    : "Digital & AI Consultant since 2008";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#121B2E",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 14,
              height: 72,
              background: "#FFBE11",
              display: "flex",
            }}
          />
          <span style={{ fontSize: 44, fontWeight: 700 }}>{SITE.name}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.1,
              maxWidth: 1000,
            }}
          >
            {headline}
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#DCE7FB" }}>
            {sub} - hire.banirisset.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
