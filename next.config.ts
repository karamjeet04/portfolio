
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",

  // Use the repository path only for GitHub Pages production builds.
  basePath: process.env.NODE_ENV === "production" ? "/portfolio" : "",

  // GitHub Pages does not process Next.js image optimization.
  images: {
    unoptimized: true,
  },

  trailingSlash: true,
};

export default nextConfig;
