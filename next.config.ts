import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the dev-only route indicator in the corner of the page.
  devIndicators: false,
  experimental: {
    // Set by the Next.js security upgrade (16.4.2 → 16.5.3).
    agentUpgrade: "security",
  },
};

export default nextConfig;
