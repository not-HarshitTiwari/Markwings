import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.markwings.co.in";
  
  const routes = [
    "",
    "/about",
    "/services",
    "/services/digital-marketing",
    "/services/web-development",
    "/services/branding",
    "/services/seo",
    "/portfolio",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
