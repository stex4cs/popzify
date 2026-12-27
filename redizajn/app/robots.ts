import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/g/"],
    },
    sitemap: "https://popzify.com/sitemap.xml",
    host: "https://popzify.com",
  };
}
