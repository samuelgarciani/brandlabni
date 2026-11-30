import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Blog cover photos request 90/92 for extra sharpness; Next 16 only allows
    // qualities explicitly listed here.
    qualities: [75, 90, 92],
  },
  async rewrites() {
    return [
      // Standalone landing (own HTML, CSS and script) kept outside the app so
      // its styles never mix with globals.css. Its images use absolute paths.
      {
        source: "/eventos/ric-2026",
        destination: "/eventos/ric-2026/index.html",
      },
    ];
  },
};

export default nextConfig;
