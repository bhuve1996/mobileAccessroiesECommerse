import type { MetadataRoute } from "next";
import { BRANDS, PRODUCTS } from "@/data/mock-data";
import { toModelSlug } from "@/lib/catalog-helpers";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.vmobilecity.com";

  const staticRoutes = [
    "",
    "/shop",
    "/bundles",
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

  const brandRoutes = BRANDS.map((b) => ({
    url: `${baseUrl}/brand/${b.slug}`,
    lastModified: new Date("2026-12-26"),
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  const modelRoutes = BRANDS.flatMap((b) =>
    b.models.map((m) => ({
      url: `${baseUrl}/brand/${b.slug}/${toModelSlug(m)}`,
      lastModified: new Date("2026-12-30"),
      changeFrequency: "weekly" as const,
      priority: 0.72,
    }))
  );

  return [...staticRoutes, ...brandRoutes, ...modelRoutes, ...productRoutes];
}
