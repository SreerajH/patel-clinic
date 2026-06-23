import type { MetadataRoute } from "next";
import { clinic } from "@/lib/clinic";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: clinic.url,
      lastModified: new Date("2026-06-23"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
