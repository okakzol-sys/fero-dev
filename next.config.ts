import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  allowedDevOrigins: ["127.0.0.1"],
  poweredByHeader: false,
  async redirects() {
    return [{
      source: "/:path*",
      has: [{ type: "host", value: "fero-dev.vercel.app" }],
      destination: "https://fero-dev.netlify.app/:path*",
      permanent: true,
    }];
  },
};
export default config;
