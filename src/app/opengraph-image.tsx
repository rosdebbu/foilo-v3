import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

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
          padding: "72px 84px",
          backgroundColor: "#1f432f",
          backgroundImage:
            "linear-gradient(to right, rgba(210,213,116,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(210,213,116,0.14) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          color: "#f4f2ea",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              backgroundColor: "#f57050",
              color: "#ffffff",
              padding: "8px 20px",
              borderRadius: "999px",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            Open to Internships
          </div>
          <div style={{ fontSize: "20px", color: "#d2d574" }}>
            Chennai, India · SRMIST
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "84px", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-2px" }}>
            Debjit Das
          </div>
          <div style={{ fontSize: "34px", color: "#ff8b6d", fontWeight: 600 }}>
            Full-Stack, AI/ML &amp; Scientific Computing
          </div>
          <div style={{ fontSize: "24px", color: "#e8e5d6", maxWidth: "900px", lineHeight: 1.4 }}>
            Undergraduate Research Fellow · NASA Space Apps 2026 Global Nominee · Browser WASM/Rust CFD · Zenodo Published Author
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid rgba(210,213,116,0.28)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#d2d574",
          }}
        >
          <span>github.com/rosdebbu · x.com/debjittt_das</span>
          <span>itsdebjit1986@gmail.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
