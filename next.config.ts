import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The whole site is statically prerendered (no server features), so we emit a
  // pure static export to `out/`. This removes any dependency on a Next.js
  // server runtime on the host — Netlify just serves the HTML/CSS/JS directly.
  output: "export",

  // We don't use next/image, but keep optimization off so a static export never
  // fails if an <Image> is added later.
  images: { unoptimized: true },
};

export default nextConfig;
