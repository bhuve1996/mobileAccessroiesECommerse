import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/mock-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sastacover.com";

  const staticRoutes = [
    "",
    "/shop",
    "/design-your-case",
    "/cart",
    "/checkout",
    "/orders",
    "/login",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-20"),
    changeFrequency: "daily" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const productRoutes = PRODUCTS.map((p) => ({
    url: `${baseUrl}/product/${p.id}`,
    lastModified: new Date("2026-12-20"),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes];
}
