import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  basePath: "/L-Alchimie-du-Miroir-3",
  assetPrefix: "/L-Alchimie-du-Miroir-3/",
};

export default nextConfig;
