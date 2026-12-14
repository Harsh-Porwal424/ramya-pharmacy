import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Never send anonymous usage data from builds / dev server.
  // (Also disabled via NEXT_TELEMETRY_DISABLED in the npm scripts.)
};

export default nextConfig;
