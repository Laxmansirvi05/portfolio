import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://laxmansirvi.me";
  return [
    { url: base },
    { url: `${base}/projects` },
    { url: `${base}/certificates` },
  ];
}