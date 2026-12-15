import { ImageResponse } from "next/og";
import { site } from "@/lib/config";
export const alt = site.brand;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function SocialImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "linear-gradient(145deg,#08090D 24%,#142355 68%,#315BFF 115%)",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        color: "#ffffff",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 138,
          fontWeight: 700,
          letterSpacing: "-7px",
          alignItems: "center",
        }}
      >
        <span style={{ color: "#7192ff" }}>&lt;</span>
        {site.brand.toLowerCase()}
        <span style={{ color: "#7192ff" }}>&gt;</span>
      </div>
      <div style={{ fontSize: 32, color: "#dbe3ff", marginTop: 30 }}>Web · Mobile · Automation</div>
    </div>,
    size,
  );
}
