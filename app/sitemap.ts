import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://banglangdang.vercel.app/" },
    { url: "https://banglangdang.vercel.app/bibliography" },
  ];
}
