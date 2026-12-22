import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets the Playwright server (playwright.config.ts) build into its own
  // folder, so it can run alongside `npm run dev` without corrupting .next.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  experimental: {
  },
  images: {
    domains: ["cdn.sanity.io", "via.placeholder.com"],
  },
  eslint:{ ignoreDuringBuilds:true }
};

export default withNextIntl(nextConfig);