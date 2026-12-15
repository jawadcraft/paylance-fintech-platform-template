import type { NextConfig } from "next";

/**
 * GitHub Pages can serve this project two ways:
 *  - project URL (https://<owner>.github.io/<repo>/) -> needs basePath
 *  - custom domain (https://paylance.jawadiftikhar.com/) -> served at the root
 * PAGES_CUSTOM_DOMAIN signals the second case so no base path is applied.
 */
const isGithubPages = process.env.GITHUB_PAGES === "true";
const repoName =
  process.env.GITHUB_REPOSITORY?.split("/")[1] ??
  "paylance-fintech-platform-template";
const customDomain = process.env.PAGES_CUSTOM_DOMAIN;
const basePath = isGithubPages && !customDomain ? `/${repoName}` : "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(isGithubPages
    ? {
        output: "export" as const,
        basePath,
        trailingSlash: true,
      }
    : {}),
};

export default nextConfig;
