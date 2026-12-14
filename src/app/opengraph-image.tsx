import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { headlines } from "@/content/copy";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        padding: 80,
        background: "#0e0e0c",
        color: "#f3efe6",
        flexDirection: "column",
        fontSize: 90,
      }}
    >
      <span style={{ color: "#ff5b1f", fontSize: 44, marginBottom: 60 }}>
        {site.name}
      </span>
      {headlines[site.variant].join(" ")}
    </div>,
    { width: 1200, height: 630 },
  );
}
