"use client";

import { useMemo, useSyncExternalStore } from "react";
import { FEATURED_PRODUCTS, Product } from "@/data/mock-data";

export interface SectionConfig {
  id: "latest" | "bestsellers" | "deal" | "flash";
  title: string;
  subtitle: string;
  badge: string;
  enabled?: boolean;
  showCountdown?: boolean;
  productIds: string[];
}

export interface DiscountConfig {
  buy2DiscountPercent: number;
  buy3DiscountPercent: number;
  freeShippingThreshold: number;
  couponCode: string;
  couponPercent: number;
}

export interface CouponConfig {
  code: string;
  discountType: "percentage" | "flat";
  value: number;
  minOrder: number;
  status: "Active" | "Paused" | "Expired";
}

export interface StorefrontConfig {
  sections: SectionConfig[];
  discounts: DiscountConfig;
  bundleProductIds: string[];
  customProducts: Product[];
  productOverrides: Record<string, Partial<Product>>;
  deletedProductIds: string[];
  coupons: CouponConfig[];
}

const STORAGE_KEY = "vmobilecity_store_config";
const EVENT_NAME = "vmobilecity-config-updated";

export const DEFAULT_STOREFRONT_CONFIG: StorefrontConfig = {
  sections: [
    {
      id: "latest",
      title: "Latest Arrivals & Trending",
      subtitle: "",
      badge: "",
      enabled: true,
      productIds: FEATURED_PRODUCTS.filter(
        (p) => p.section === "latest" || p.tag === "New" || p.tag === "Latest" || p.tag === "Trending"
      ).map((p) => p.id),
    },
    {
      id: "bestsellers",
      title: "Best Sellers",
      subtitle: "",
      badge: "",
      enabled: true,
      productIds: FEATURED_PRODUCTS.filter(
        (p) =>
          p.section === "bestseller" ||
          p.title.toLowerCase().includes("magsafe") ||
          p.title.toLowerCase().includes("anti-yellowing")
      ).map((p) => p.id),
    },
    {
      id: "deal",
      title: "Deal of the Day",
      subtitle: "",
      badge: "Up to 64% OFF",
      enabled: true,
      productIds: FEATURED_PRODUCTS.filter(
        (p) => p.section === "deal" || p.discountPercent >= 60
      ).map((p) => p.id),
    },
    {
      id: "flash",
      title: "Flash Sale",
      subtitle: "",
      badge: "Limited Time",
      enabled: true,
      showCountdown: true,
      productIds: [...FEATURED_PRODUCTS]
        .sort((a, b) => b.discountPercent - a.discountPercent)
        .map((p) => p.id),
    },
  ],
  discounts: {
    buy2DiscountPercent: 10,
    buy3DiscountPercent: 15,
    freeShippingThreshold: 500,
    couponCode: "INDIAFIRST",
    couponPercent: 10,
  },
  bundleProductIds: FEATURED_PRODUCTS.filter((p) => p.inStock).map((p) => p.id),
  customProducts: [],
  productOverrides: {},
  deletedProductIds: [],
  coupons: [
    { code: "INDIAFIRST", discountType: "percentage", value: 10, minOrder: 500, status: "Active" },
    { code: "FLAT200", discountType: "flat", value: 200, minOrder: 1199, status: "Active" },
    { code: "DIWALI50", discountType: "percentage", value: 50, minOrder: 1999, status: "Expired" },
  ],
};

const LEGACY_SUBTITLES = new Set([
  "Fresh drops for iPhone, Samsung, OnePlus & Nothing",
  "MagSafe & Anti-Yellowing favorites",
  "Handpicked daily price drops",
  "Limited-time offers",
]);

export function loadStorefrontConfig(): StorefrontConfig {
  if (typeof window === "undefined") return DEFAULT_STOREFRONT_CONFIG;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STOREFRONT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<StorefrontConfig>;
    const sections = parsed.sections?.length
      ? parsed.sections.map((sec) => ({
          ...sec,
          enabled: sec.enabled !== false,
          showCountdown: sec.id === "flash" ? sec.showCountdown !== false : sec.showCountdown,
          subtitle: LEGACY_SUBTITLES.has(sec.subtitle) ? "" : sec.subtitle,
          badge:
            (sec.id === "latest" && (sec.badge === "New & Trending" || sec.badge === "Fresh Drops")) ||
            (sec.id === "bestsellers" && sec.badge === "MagSafe Pick")
              ? ""
              : sec.badge,
        }))
      : DEFAULT_STOREFRONT_CONFIG.sections;
    return {
      sections,
      discounts: { ...DEFAULT_STOREFRONT_CONFIG.discounts, ...(parsed.discounts || {}) },
      bundleProductIds: Array.isArray(parsed.bundleProductIds)
        ? parsed.bundleProductIds
        : DEFAULT_STOREFRONT_CONFIG.bundleProductIds,
      customProducts: Array.isArray(parsed.customProducts) ? parsed.customProducts : [],
      productOverrides:
        parsed.productOverrides && typeof parsed.productOverrides === "object"
          ? parsed.productOverrides
          : {},
      deletedProductIds: Array.isArray(parsed.deletedProductIds) ? parsed.deletedProductIds : [],
      coupons:
        Array.isArray(parsed.coupons) && parsed.coupons.length > 0
          ? parsed.coupons
          : DEFAULT_STOREFRONT_CONFIG.coupons,
    };
  } catch {
    return DEFAULT_STOREFRONT_CONFIG;
  }
}

export function getMergedProducts(config: StorefrontConfig): Product[] {
  const deletedSet = new Set(config.deletedProductIds || []);
  const overrides = config.productOverrides || {};
  const combined = [...(config.customProducts || []), ...FEATURED_PRODUCTS];
  return combined
    .filter((p) => !deletedSet.has(p.id))
    .map((p) => {
      const ov = overrides[p.id];
      return ov ? { ...p, ...ov } : p;
    });
}

export function useStorefrontProducts(): Product[] {
  const config = useStorefrontConfig();
  return useMemo(() => getMergedProducts(config), [config]);
}

export function resolveCouponDiscount(
  rawCode: string,
  subtotal: number,
  config: StorefrontConfig
): { valid: boolean; discount: number; error?: string } {
  const code = rawCode.trim().toUpperCase();
  if (!code) {
    return { valid: false, discount: 0, error: `Enter a coupon code (e.g. ${config.discounts.couponCode})` };
  }

  if (code === config.discounts.couponCode.toUpperCase()) {
    return {
      valid: true,
      discount: Math.round(subtotal * (config.discounts.couponPercent / 100)),
    };
  }

  const matched = (config.coupons || []).find((c) => c.code.toUpperCase() === code);
  if (!matched) {
    return { valid: false, discount: 0, error: `Invalid coupon code. Try '${config.discounts.couponCode}'` };
  }
  if (matched.status !== "Active") {
    return { valid: false, discount: 0, error: `Coupon '${matched.code}' is ${matched.status.toLowerCase()}.` };
  }
  if (subtotal < matched.minOrder) {
    return {
      valid: false,
      discount: 0,
      error: `Minimum order ₹${matched.minOrder} required for '${matched.code}'.`,
    };
  }

  const discount =
    matched.discountType === "percentage"
      ? Math.round(subtotal * (matched.value / 100))
      : Math.min(subtotal, matched.value);

  return { valid: true, discount };
}

export function calculateOrderTotals(
  items: { price: number; quantity: number }[],
  config: StorefrontConfig,
  couponCode = "",
  isPickup = false
) {
  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const bulkRate =
    totalQty >= 3
      ? config.discounts.buy3DiscountPercent / 100
      : totalQty === 2
      ? config.discounts.buy2DiscountPercent / 100
      : 0;
  const bulkDiscount = Math.round(subtotal * bulkRate);
  const afterBulk = subtotal - bulkDiscount;

  const trimmedCoupon = couponCode.trim();
  const couponResult = trimmedCoupon
    ? resolveCouponDiscount(trimmedCoupon, afterBulk, config)
    : { valid: false, discount: 0 };
  const couponDiscount = couponResult.valid ? couponResult.discount : 0;

  const afterDiscounts = Math.max(0, afterBulk - couponDiscount);
  const freeShippingThreshold = config.discounts.freeShippingThreshold;
  const shipping =
    isPickup || afterDiscounts >= freeShippingThreshold || subtotal === 0 ? 0 : 49;
  const finalTotal = Math.max(0, afterDiscounts + shipping);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - afterDiscounts);

  return {
    totalQty,
    subtotal,
    bulkRate,
    bulkDiscount,
    afterBulk,
    couponDiscount,
    couponValid: couponResult.valid,
    couponError: couponResult.error,
    afterDiscounts,
    freeShippingThreshold,
    shipping,
    finalTotal,
    remainingForFreeShipping,
  };
}

let cachedRaw: string | null | undefined = undefined;
let cachedSnapshot: StorefrontConfig = DEFAULT_STOREFRONT_CONFIG;

function getStorefrontSnapshot(): StorefrontConfig {
  if (typeof window === "undefined") return DEFAULT_STOREFRONT_CONFIG;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedSnapshot;
    cachedRaw = raw;
    cachedSnapshot = raw ? loadStorefrontConfig() : DEFAULT_STOREFRONT_CONFIG;
    return cachedSnapshot;
  } catch {
    return DEFAULT_STOREFRONT_CONFIG;
  }
}

function getServerStorefrontSnapshot(): StorefrontConfig {
  return DEFAULT_STOREFRONT_CONFIG;
}

function subscribeStorefrontConfig(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(EVENT_NAME, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT_NAME, callback);
    window.removeEventListener("storage", callback);
  };
}

export function saveStorefrontConfig(config: StorefrontConfig) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    window.dispatchEvent(new Event(EVENT_NAME));
  } catch {
    // ignore storage errors
  }
}

export function useStorefrontConfig() {
  return useSyncExternalStore(
    subscribeStorefrontConfig,
    getStorefrontSnapshot,
    getServerStorefrontSnapshot
  );
}
