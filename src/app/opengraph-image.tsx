import { ImageResponse } from "next/og";

export const alt = "arshatreadswork — Dari ide, jadi nyata. Maklun & custom jahit.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ background: "#f7f5ef", color: "#292d28", width: "100%", height: "100%", display: "flex", padding: "66px 78px", flexDirection: "column", justifyContent: "space-between" }}><div style={{ display: "flex", fontSize: 26, letterSpacing: -1 }}>arshatreadswork<span style={{ color: "#a3472f", marginLeft: 4 }}>.</span></div><div style={{ display: "flex", flexDirection: "column", fontSize: 100, lineHeight: 1.02, letterSpacing: -5 }}><span>Dari ide,</span><span style={{ color: "#a3472f" }}>jadi nyata.</span></div><div style={{ display: "flex", fontSize: 18, letterSpacing: 5, borderTop: "1px solid #c9cebd", paddingTop: 25 }}>MAKLUN & CUSTOM JAHIT</div><div style={{ position: "absolute", right: 84, top: 96, display: "flex", width: 260, height: 430, border: "2px solid #a3472f", borderRadius: "150px 150px 0 0", transform: "rotate(20deg)", opacity: .3 }} /></div>, size);
}
