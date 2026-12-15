import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social preview, used by every page without its own photo. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          color: "white",
          background: "linear-gradient(135deg, #9F1239 0%, #DC2626 45%, #F97316 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 40, fontWeight: 700 }}>
          <svg width="64" height="64" viewBox="0 0 40 40">
            <path d="M27 3c-5.200 0-9 3.900-9 8.800C18 18 27 26 27 26s9-8 9-14.200C36 6.900 32.200 3 27 3z" fill="white" />
            <circle cx="27" cy="11.800" r="3.300" fill="#DC2626" />
            <path d="M4 34c6 4 12-3 9-8s3-9 8-7" fill="none" stroke="white" strokeWidth="2.400" strokeLinecap="round" strokeDasharray="0.100 4.600" />
          </svg>
          {site.name}
        </div>
        <div style={{ marginTop: 40, fontSize: 76, fontWeight: 800, lineHeight: 1.1, maxWidth: 950 }}>
          Every mile tells a story, every journey makes a memory.
        </div>
        <div style={{ marginTop: 36, fontSize: 32, opacity: 0.92 }}>
          Delhi day tours · Car rental · Himachal · Kashmir · Rajasthan
        </div>
      </div>
    ),
    size,
  );
}
