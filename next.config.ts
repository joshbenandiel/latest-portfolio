import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is plain static HTML, written to out/ at build time.
  output: "export",
};

export default nextConfig;
