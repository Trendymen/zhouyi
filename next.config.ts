import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/zhouyi",
  images: { unoptimized: true },
};

export default nextConfig;
