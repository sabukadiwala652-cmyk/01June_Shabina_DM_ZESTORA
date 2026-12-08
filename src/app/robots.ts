import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/login", "/api/", "/cart", "/checkout"],
      },
    ],
    sitemap: "https://zestora-3h3t.onrender.com/sitemap.xml",
  };
}
