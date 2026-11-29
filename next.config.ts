import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep canonical and social preview tags in the initial HTML head.
  htmlLimitedBots: /.*/,
};

export default nextConfig;
