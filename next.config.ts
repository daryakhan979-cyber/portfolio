import type { NextConfig } from "next";

/**
 * Sub-path the site is served from. Empty for https://username.github.io or a custom domain,
 * "/repo-name" for a GitHub Pages project site. The GitHub Actions workflow sets this automatically.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
