import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this app; a stray parent lockfile otherwise
  // makes Turbopack infer the wrong root.
  turbopack: {
    root: import.meta.dirname,
  },
  images: {
    // Next 16: images.domains is deprecated; use remotePatterns.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
    // Next 16 defaults qualities to [75] only; allow a couple more for hero art.
    qualities: [60, 75, 90],
  },
};

export default nextConfig;
