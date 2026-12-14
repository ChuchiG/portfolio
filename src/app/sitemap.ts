import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: "https://jesusgajate.dev",
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: "https://jesusgajate.dev/aviso-legal",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: "https://jesusgajate.dev/politica-de-privacidad",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];
}
