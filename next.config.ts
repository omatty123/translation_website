import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  async rewrites() {
    return [{ source: "/bibliography", destination: "/bibliography/index.html" }];
  },
};

export default nextConfig;
