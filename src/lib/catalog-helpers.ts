import { BRANDS, Brand, Product } from "@/data/mock-data";

/** Converts a display model name (e.g. "iPhone 17 Pro Max") into a clean URL slug. */
export function toModelSlug(model: string): string {
  return model
    .trim()
    .toLowerCase()
    .replace(/\+/g, "-plus")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Resolves a brand by URL slug or id, defaulting to Apple. */
export function resolveBrand(slugOrId: string): Brand {
  const key = decodeURIComponent(slugOrId || "apple").toLowerCase();
  return BRANDS.find((b) => b.slug === key || b.id === key) || BRANDS[0];
}

/** Resolves a URL [model] segment back to the canonical model display name (or "all"). */
export function resolveModelFromSlug(brand: Brand, rawModelParam: string): string {
  const decoded = decodeURIComponent(rawModelParam || "").trim();
  const normalized = decoded.toLowerCase();
  if (!normalized || normalized === "all") return "all";

  const targetSlug = toModelSlug(decoded);
  const direct = brand.models.find(
    (m) => m.toLowerCase() === normalized || toModelSlug(m) === targetSlug
  );
  if (direct) return direct;

  for (const b of BRANDS) {
    const match = b.models.find(
      (m) => m.toLowerCase() === normalized || toModelSlug(m) === targetSlug
    );
    if (match) return match;
  }

  return decoded.replace(/-/g, " ");
}

const BRAND_ALIASES: Record<string, string[]> = {
  apple: ["apple", "iphone", "ipad", "macbook", "airpods", "watch"],
  samsung: ["samsung", "galaxy", "z fold", "z flip"],
  oneplus: ["oneplus", "nord"],
  xiaomi: ["xiaomi", "redmi", "poco"],
  "vivo-iqoo": ["vivo", "iqoo"],
  realme: ["realme", "narzo"],
  nothing: ["nothing", "cmf"],
  pixel: ["google", "pixel"],
};

/** Checks whether a product belongs to a brand (including universal/MagSafe gear). */
export function matchesBrandProduct(product: Product, brand: Brand): boolean {
  const pBrand = product.brand.toLowerCase();
  if (pBrand === "universal") return true;

  const aliases = BRAND_ALIASES[brand.slug] || [brand.name.toLowerCase(), brand.slug];
  if (aliases.some((alias) => pBrand.includes(alias))) return true;

  return product.compatibleModels.some((m) => {
    const lm = m.toLowerCase();
    return (
      lm.includes("universal") ||
      lm.includes("all ") ||
      aliases.some((alias) => lm.includes(alias))
    );
  });
}

/** Checks whether a product is compatible with a specific phone model. */
export function matchesModelProduct(product: Product, modelName: string): boolean {
  if (!modelName || modelName === "all") return true;
  const target = modelName.toLowerCase();
  return product.compatibleModels.some((m) => {
    const lm = m.toLowerCase();
    return lm.includes(target) || lm.includes("all ") || lm.includes("universal");
  });
}

/** Groups a brand's model list into clean series buckets when there are many models. */
export function getModelSeriesBuckets(brand: Brand): { label: string; models: string[] }[] {
  const buckets = new Map<string, string[]>();

  const classify = (model: string): string => {
    const lower = model.toLowerCase();
    if (brand.slug === "apple") {
      const m = lower.match(/iphone\s+(1[5-9]|2[0-9])/);
      if (m) return `${m[1]} Series`;
      if (lower.includes("iphone")) return "14 & Older";
      return "Other";
    }
    if (brand.slug === "samsung") {
      if (lower.includes("z fold") || lower.includes("z flip")) return "Z Fold / Flip";
      if (lower.includes("galaxy s")) return "Galaxy S";
      if (lower.includes("galaxy a") || lower.includes("galaxy m")) return "Galaxy A / M";
      return "Other";
    }
    if (brand.slug === "xiaomi") {
      if (lower.includes("redmi")) return "Redmi";
      if (lower.includes("poco")) return "POCO";
      return "Xiaomi";
    }
    if (brand.slug === "vivo-iqoo") {
      if (lower.includes("iqoo")) return "iQOO";
      return "Vivo";
    }
    return model.split(" ").slice(0, 2).join(" ");
  };

  brand.models.forEach((model) => {
    const key = classify(model);
    const list = buckets.get(key) || [];
    list.push(model);
    buckets.set(key, list);
  });

  return Array.from(buckets.entries()).map(([label, models]) => ({ label, models }));
}
