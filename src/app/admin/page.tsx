"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BRANDS, CATEGORIES, FEATURED_PRODUCTS, Product, ProductTag } from "@/data/mock-data";
import { formatINR } from "@/lib/utils";
import {
  CouponConfig,
  DEFAULT_STOREFRONT_CONFIG,
  StorefrontConfig,
  getMergedProducts,
  saveStorefrontConfig,
  useStorefrontConfig,
} from "@/lib/storefront-config";
import {
  Package,
  Tag,
  TrendingUp,
  AlertTriangle,
  Plus,
  Search,
  LayoutGrid,
  Percent,
  Check,
  RotateCcw,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

const PRODUCT_IMAGE_PRESETS = [
  { label: "Clear MagSafe (White)", url: "/images/products/magsafe-clear-white.jpg" },
  { label: "MagSafe (Dark)", url: "/images/products/magsafe-case.jpg" },
  { label: "Colorful Custom", url: "/images/banners/hero-custom-colorful.jpg" },
  { label: "ANC Earbuds (Blue)", url: "/images/products/earbuds-colorful.jpg" },
  { label: "Watch Loops (Light)", url: "/images/products/watch-gear-mix.jpg" },
  { label: "Tablet & Lanyard (Color)", url: "/images/products/accessories-colorful.jpg" },
  { label: "Tempered Glass", url: "/images/products/tempered-glass.jpg" },
  { label: "Fast Charger", url: "/images/products/fast-charger.jpg" },
  { label: "Braided Cable", url: "/images/products/braided-cable.jpg" },
  { label: "Car Mount", url: "/images/products/car-mount.jpg" },
  { label: "White Clear Bundle", url: "/images/banners/hero-bundle-white.jpg" },
];

const UNIQUE_CATEGORIES = Array.from(
  new Map(CATEGORIES.map((c) => [c.slug, { slug: c.slug, name: c.name }])).values()
);

const BRAND_OPTIONS = [...BRANDS.map((b) => b.name), "Universal"];
const TAG_OPTIONS: ProductTag[] = ["New", "Latest", "Trending", "Sale", "Bestseller"];
const DISCOUNT_PRESETS = [0, 10, 20, 30, 40, 50, 60];

function clampPercent(pct: number): number {
  if (!Number.isFinite(pct)) return 0;
  return Math.max(0, Math.min(95, Math.round(pct)));
}

function calcPriceFromDiscount(mrp: number, discountPercent: number): number {
  const safeMrp = Math.max(1, Math.round(mrp || 0));
  const pct = clampPercent(discountPercent);
  return Math.max(1, Math.round(safeMrp * (1 - pct / 100)));
}

function calcDiscountFromPrice(mrp: number, price: number): number {
  if (!mrp || mrp <= 0 || price >= mrp) return 0;
  return clampPercent(((mrp - price) / mrp) * 100);
}

interface ProductDraft {
  id: string;
  isNew: boolean;
  title: string;
  category: string;
  brand: string;
  compatibleModelsText: string;
  mrp: number;
  discountPercent: number;
  price: number;
  tag: ProductTag;
  stockQty: number;
  inStock: boolean;
  image: string;
  featuresText: string;
  sectionIds: ("latest" | "bestsellers" | "deal" | "flash")[];
  includeInBundles: boolean;
}

function draftFromProduct(p: Product, config: StorefrontConfig): ProductDraft {
  return {
    id: p.id,
    isNew: false,
    title: p.title,
    category: p.category,
    brand: p.brand,
    compatibleModelsText: p.compatibleModels.join(", "),
    mrp: p.mrp,
    discountPercent: p.discountPercent,
    price: p.price,
    tag: p.tag || "New",
    stockQty: p.stockQty,
    inStock: p.inStock,
    image: p.image,
    featuresText: p.features.join(", "),
    sectionIds: config.sections
      .filter((s) => s.productIds.includes(p.id))
      .map((s) => s.id),
    includeInBundles: config.bundleProductIds.includes(p.id),
  };
}

function blankDraft(): ProductDraft {
  const mrp = 999;
  const discountPercent = 40;
  return {
    id: `custom-${Date.now()}`,
    isNew: true,
    title: "",
    category: "cases-covers",
    brand: "Apple",
    compatibleModelsText: "iPhone 17 Pro, iPhone 16 Pro",
    mrp,
    discountPercent,
    price: calcPriceFromDiscount(mrp, discountPercent),
    tag: "New",
    stockQty: 25,
    inStock: true,
    image: "/images/products/magsafe-case.jpg",
    featuresText: "MagSafe N52 Ring, Anti-Yellowing TPU, 10ft Drop Protection",
    sectionIds: ["latest"],
    includeInBundles: true,
  };
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<"inventory" | "sections" | "discounts" | "coupons">(
    "inventory"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [inventoryScope, setInventoryScope] = useState<"all" | "added" | "low">("all");
  const [bulkTarget, setBulkTarget] = useState("all");
  const [bulkPercent, setBulkPercent] = useState(35);

  const config = useStorefrontConfig();
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [editingDraft, setEditingDraft] = useState<ProductDraft | null>(null);

  const [newCouponCode, setNewCouponCode] = useState("");
  const [newCouponType, setNewCouponType] = useState<"percentage" | "flat">("percentage");
  const [newCouponValue, setNewCouponValue] = useState(15);
  const [newCouponMinOrder, setNewCouponMinOrder] = useState(499);
  const [showCouponForm, setShowCouponForm] = useState(false);

  useEffect(() => {
    if (!editingDraft) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEditingDraft(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [editingDraft]);

  const persistConfig = (next: StorefrontConfig, label = "Saved Live") => {
    saveStorefrontConfig(next);
    setSavedNotice(label);
    setTimeout(() => setSavedNotice(null), 1800);
  };

  const products = useMemo(() => getMergedProducts(config), [config]);
  const customProductIds = useMemo(
    () => new Set((config.customProducts || []).map((p) => p.id)),
    [config.customProducts]
  );

  const updateProductFields = (productId: string, patch: Partial<Product>, label = "Product Updated") => {
    const isCustom = customProductIds.has(productId);
    if (isCustom) {
      persistConfig(
        {
          ...config,
          customProducts: config.customProducts.map((p) =>
            p.id === productId ? { ...p, ...patch } : p
          ),
        },
        label
      );
    } else {
      persistConfig(
        {
          ...config,
          productOverrides: {
            ...config.productOverrides,
            [productId]: {
              ...(config.productOverrides[productId] || {}),
              ...patch,
            },
          },
        },
        label
      );
    }
  };

  const toggleStock = (p: Product) => {
    const nextInStock = !p.inStock;
    updateProductFields(
      p.id,
      { inStock: nextInStock, stockQty: nextInStock ? Math.max(10, p.stockQty || 20) : 0 },
      nextInStock ? "Marked In Stock" : "Marked Out of Stock"
    );
  };

  const updateQuantity = (p: Product, delta: number) => {
    const nextQty = Math.max(0, p.stockQty + delta);
    updateProductFields(p.id, { stockQty: nextQty, inStock: nextQty > 0 }, "Stock Saved");
  };

  const updateInlineDiscountPercent = (p: Product, rawPct: number) => {
    const discountPercent = clampPercent(rawPct);
    const price = calcPriceFromDiscount(p.mrp, discountPercent);
    updateProductFields(p.id, { discountPercent, price }, `Applied ${discountPercent}% OFF`);
  };

  const applyBulkDiscount = () => {
    const pct = clampPercent(bulkPercent);
    const targets = products.filter((p) => {
      if (bulkTarget === "added") return customProductIds.has(p.id);
      if (bulkTarget === "all") return true;
      return p.category === bulkTarget;
    });
    if (targets.length === 0) return;

    const targetIds = new Set(targets.map((t) => t.id));
    const nextCustom = config.customProducts.map((p) =>
      targetIds.has(p.id)
        ? { ...p, discountPercent: pct, price: calcPriceFromDiscount(p.mrp, pct) }
        : p
    );
    const nextOverrides = { ...config.productOverrides };
    targets.forEach((p) => {
      if (!customProductIds.has(p.id)) {
        const mrp = nextOverrides[p.id]?.mrp ?? p.mrp;
        nextOverrides[p.id] = {
          ...(nextOverrides[p.id] || {}),
          discountPercent: pct,
          price: calcPriceFromDiscount(mrp, pct),
        };
      }
    });

    persistConfig(
      {
        ...config,
        customProducts: nextCustom,
        productOverrides: nextOverrides,
      },
      `Applied ${pct}% OFF to ${targets.length} products`
    );
  };

  const handleSaveDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDraft || !editingDraft.title.trim()) return;

    const models = editingDraft.compatibleModelsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const features = editingDraft.featuresText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const mrp = Math.max(1, Math.round(editingDraft.mrp));
    const discountPercent = clampPercent(editingDraft.discountPercent);
    const price = Math.max(1, Math.round(editingDraft.price));

    const builtProduct: Product = {
      id: editingDraft.id,
      title: editingDraft.title.trim(),
      category: editingDraft.category,
      brand: editingDraft.brand,
      compatibleModels: models.length > 0 ? models : ["Universal"],
      mrp,
      price,
      discountPercent,
      rating: 4.8,
      reviewsCount: 1,
      tag: editingDraft.tag,
      inStock: editingDraft.inStock,
      stockQty: Math.max(0, Math.round(editingDraft.stockQty)),
      image: editingDraft.image.trim() || "/images/products/magsafe-case.jpg",
      features: features.length > 0 ? features : ["VMobile City Assured Quality"],
    };

    const isBuiltIn = FEATURED_PRODUCTS.some((fp) => fp.id === builtProduct.id);
    const nextCustom = editingDraft.isNew
      ? [builtProduct, ...config.customProducts]
      : isBuiltIn
        ? config.customProducts
        : config.customProducts.map((cp) =>
            cp.id === builtProduct.id ? { ...cp, ...builtProduct } : cp
          );

    const nextOverrides =
      !editingDraft.isNew && isBuiltIn
        ? {
            ...config.productOverrides,
            [builtProduct.id]: {
              title: builtProduct.title,
              category: builtProduct.category,
              brand: builtProduct.brand,
              compatibleModels: builtProduct.compatibleModels,
              mrp: builtProduct.mrp,
              price: builtProduct.price,
              discountPercent: builtProduct.discountPercent,
              tag: builtProduct.tag,
              inStock: builtProduct.inStock,
              stockQty: builtProduct.stockQty,
              image: builtProduct.image,
              features: builtProduct.features,
            },
          }
        : config.productOverrides;

    const nextSections = config.sections.map((sec) => {
      const shouldInclude = editingDraft.sectionIds.includes(sec.id);
      const exists = sec.productIds.includes(builtProduct.id);
      if (shouldInclude && !exists) {
        return { ...sec, productIds: [builtProduct.id, ...sec.productIds] };
      }
      if (!shouldInclude && exists) {
        return { ...sec, productIds: sec.productIds.filter((id) => id !== builtProduct.id) };
      }
      return sec;
    });

    const nextBundles = editingDraft.includeInBundles
      ? Array.from(new Set([builtProduct.id, ...config.bundleProductIds]))
      : config.bundleProductIds.filter((id) => id !== builtProduct.id);

    persistConfig(
      {
        ...config,
        customProducts: nextCustom,
        productOverrides: nextOverrides,
        sections: nextSections,
        bundleProductIds: nextBundles,
      },
      editingDraft.isNew ? "New Product Added Live" : "Product Saved Live"
    );
    setEditingDraft(null);
  };

  const handleDeleteProduct = (p: Product) => {
    const isCustom = customProductIds.has(p.id);
    const nextSections = config.sections.map((sec) => ({
      ...sec,
      productIds: sec.productIds.filter((id) => id !== p.id),
    }));
    const nextBundles = config.bundleProductIds.filter((id) => id !== p.id);

    if (isCustom) {
      persistConfig(
        {
          ...config,
          customProducts: config.customProducts.filter((cp) => cp.id !== p.id),
          sections: nextSections,
          bundleProductIds: nextBundles,
        },
        "Added Product Deleted"
      );
    } else {
      persistConfig(
        {
          ...config,
          deletedProductIds: Array.from(new Set([...config.deletedProductIds, p.id])),
          sections: nextSections,
          bundleProductIds: nextBundles,
        },
        "Product Removed from Storefront"
      );
    }
  };

  const updateSectionField = (
    sectionId: "latest" | "bestsellers" | "deal" | "flash",
    field: "title" | "badge",
    value: string
  ) => {
    const next: StorefrontConfig = {
      ...config,
      sections: config.sections.map((s) =>
        s.id === sectionId ? { ...s, [field]: value } : s
      ),
    };
    persistConfig(next);
  };

  const toggleSectionEnabled = (sectionId: "latest" | "bestsellers" | "deal" | "flash") => {
    const target = config.sections.find((s) => s.id === sectionId);
    const nextEnabled = target?.enabled === false;
    const next: StorefrontConfig = {
      ...config,
      sections: config.sections.map((s) =>
        s.id === sectionId ? { ...s, enabled: nextEnabled } : s
      ),
    };
    persistConfig(
      next,
      `${target?.title || "Section"} turned ${nextEnabled ? "ON" : "OFF"}`
    );
  };

  const toggleFlashCountdown = (sectionId: "latest" | "bestsellers" | "deal" | "flash") => {
    const target = config.sections.find((s) => s.id === sectionId);
    const nextCountdown = target?.showCountdown === false;
    const next: StorefrontConfig = {
      ...config,
      sections: config.sections.map((s) =>
        s.id === sectionId ? { ...s, showCountdown: nextCountdown } : s
      ),
    };
    persistConfig(next, `Timer ${nextCountdown ? "ON" : "OFF"}`);
  };

  const selectFlashTopDeals = (sectionId: "latest" | "bestsellers" | "deal" | "flash") => {
    const ids = products.filter((p) => p.discountPercent >= 50).map((p) => p.id);
    const next: StorefrontConfig = {
      ...config,
      sections: config.sections.map((s) =>
        s.id === sectionId ? { ...s, productIds: ids } : s
      ),
    };
    persistConfig(next, `Selected ${ids.length} products (50%+ OFF)`);
  };

  const toggleSectionProduct = (
    sectionId: "latest" | "bestsellers" | "deal" | "flash",
    productId: string
  ) => {
    const next: StorefrontConfig = {
      ...config,
      sections: config.sections.map((s) => {
        if (s.id !== sectionId) return s;
        const exists = s.productIds.includes(productId);
        return {
          ...s,
          productIds: exists
            ? s.productIds.filter((x) => x !== productId)
            : [...s.productIds, productId],
        };
      }),
    };
    persistConfig(next);
  };

  const toggleBundleProduct = (productId: string) => {
    const exists = config.bundleProductIds.includes(productId);
    const next: StorefrontConfig = {
      ...config,
      bundleProductIds: exists
        ? config.bundleProductIds.filter((x) => x !== productId)
        : [...config.bundleProductIds, productId],
    };
    persistConfig(next);
  };

  const updateDiscount = (
    field: keyof StorefrontConfig["discounts"],
    value: number | string
  ) => {
    const next: StorefrontConfig = {
      ...config,
      discounts: {
        ...config.discounts,
        [field]: value,
      },
    };
    persistConfig(next);
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = newCouponCode.trim().toUpperCase();
    if (!code) return;
    const entry: CouponConfig = {
      code,
      discountType: newCouponType,
      value: Math.max(1, Math.round(newCouponValue)),
      minOrder: Math.max(0, Math.round(newCouponMinOrder)),
      status: "Active",
    };
    const nextCoupons = [entry, ...config.coupons.filter((c) => c.code !== code)];
    persistConfig({ ...config, coupons: nextCoupons }, `Coupon ${code} Created`);
    setNewCouponCode("");
    setShowCouponForm(false);
  };

  const toggleCouponStatus = (code: string) => {
    const nextCoupons = config.coupons.map((c) => {
      if (c.code !== code) return c;
      const nextStatus: CouponConfig["status"] = c.status === "Active" ? "Paused" : "Active";
      return { ...c, status: nextStatus };
    });
    persistConfig({ ...config, coupons: nextCoupons }, "Coupon Updated");
  };

  const deleteCoupon = (code: string) => {
    persistConfig(
      { ...config, coupons: config.coupons.filter((c) => c.code !== code) },
      "Coupon Deleted"
    );
  };

  const lowStockCount = products.filter((p) => p.stockQty < 15).length;

  const filteredProducts = products.filter((p) => {
    if (inventoryScope === "added" && !customProductIds.has(p.id)) return false;
    if (inventoryScope === "low" && p.stockQty >= 15) return false;
    if (categoryFilter !== "all" && p.category !== categoryFilter) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.compatibleModels.some((m) => m.toLowerCase().includes(q))
    );
  });

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 py-6 space-y-6">
      {/* Admin Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-5">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-[4px] bg-yellow-400 text-black">
              VMobile City Admin
            </span>
            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-[4px] bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
              Browser Storage Mode (Pre-Backend)
            </span>
          </div>
          <h1 className="text-2xl font-black text-zinc-900 dark:text-zinc-50 mt-1">
            Products, Percentage Discounts &amp; Store Admin
          </h1>
          <p className="text-xs text-zinc-500">
            Add products, edit MRP &amp; discount percentages (% OFF), assign homepage sections, and sync bundles/coupons live.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {savedNotice && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-emerald-500 text-white text-xs font-black">
              <Check className="w-3.5 h-3.5" /> {savedNotice}
            </span>
          )}
          <div
            role="tablist"
            aria-label="Admin sections"
            className="flex bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-1 rounded-[4px] flex-wrap gap-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "inventory"}
              onClick={() => setActiveTab("inventory")}
              className={`px-3 py-1.5 text-xs font-black rounded-[4px] transition ${
                activeTab === "inventory"
                  ? "bg-yellow-400 text-black"
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              }`}
            >
              Products &amp; % ({products.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "sections"}
              onClick={() => setActiveTab("sections")}
              className={`px-3 py-1.5 text-xs font-black rounded-[4px] transition inline-flex items-center gap-1 ${
                activeTab === "sections"
                  ? "bg-yellow-400 text-black"
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Sections ({config.sections.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "discounts"}
              onClick={() => setActiveTab("discounts")}
              className={`px-3 py-1.5 text-xs font-black rounded-[4px] transition inline-flex items-center gap-1 ${
                activeTab === "discounts"
                  ? "bg-yellow-400 text-black"
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              }`}
            >
              <Percent className="w-3.5 h-3.5" />
              Bundles &amp; Rules
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "coupons"}
              onClick={() => setActiveTab("coupons")}
              className={`px-3 py-1.5 text-xs font-black rounded-[4px] transition ${
                activeTab === "coupons"
                  ? "bg-yellow-400 text-black"
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              }`}
            >
              Coupons ({config.coupons.length})
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="p-4 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
          <div className="flex items-center justify-between text-zinc-500 mb-1.5">
            <span className="text-xs font-semibold">Total Products</span>
            <Package className="w-4 h-4 text-yellow-500" />
          </div>
          <div className="text-xl font-black text-zinc-900 dark:text-zinc-100">{products.length}</div>
          <div className="text-[10px] text-zinc-400 mt-0.5">
            {config.customProducts.length} added in admin
          </div>
        </div>

        <div className="p-4 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
          <div className="flex items-center justify-between text-zinc-500 mb-1.5">
            <span className="text-xs font-semibold">Low Stock / OOS</span>
            <AlertTriangle className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-xl font-black text-amber-600">{lowStockCount}</div>
          <div className="text-[10px] text-zinc-400 mt-0.5">Requires re-order</div>
        </div>

        <div className="p-4 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
          <div className="flex items-center justify-between text-zinc-500 mb-1.5">
            <span className="text-xs font-semibold">Bundle Discounts</span>
            <Tag className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-xl font-black text-emerald-600">
            {config.discounts.buy2DiscountPercent}% / {config.discounts.buy3DiscountPercent}%
          </div>
          <div className="text-[10px] text-zinc-400 mt-0.5">
            {config.bundleProductIds.length} products in /bundles
          </div>
        </div>

        <div className="p-4 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
          <div className="flex items-center justify-between text-zinc-500 mb-1.5">
            <span className="text-xs font-semibold">Homepage Sections</span>
            <TrendingUp className="w-4 h-4 text-yellow-500" />
          </div>
          <div className="text-xl font-black text-zinc-900 dark:text-zinc-100">
            {config.sections.filter((s) => s.enabled !== false).length}/{config.sections.length} ON
          </div>
          <div className="text-[10px] text-zinc-400 mt-0.5">
            Flash Sale:{" "}
            <span
              className={
                config.sections.find((s) => s.id === "flash")?.enabled !== false
                  ? "text-emerald-500 font-black"
                  : "text-red-500 font-black"
              }
            >
              {config.sections.find((s) => s.id === "flash")?.enabled !== false ? "ON" : "OFF"}
            </span>
          </div>
        </div>
      </div>

      {/* Tab 1: Products, Inventory & Percentage Discounts */}
      {activeTab === "inventory" && (
        <div className="space-y-4">
          {/* Top Controls */}
          <div className="flex flex-col lg:flex-row gap-3 justify-between items-stretch lg:items-center">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative w-full sm:w-64">
                <input
                  type="text"
                  aria-label="Search admin products"
                  placeholder="Search products, brands, models..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-xs pl-9 pr-3 py-2 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>

              <select
                aria-label="Filter inventory by category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="text-xs px-3 py-2 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 font-bold"
              >
                <option value="all">All Categories</option>
                {UNIQUE_CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-900 p-1 rounded-[4px] border border-zinc-200 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setInventoryScope("all")}
                  className={`px-2.5 py-1 rounded-[4px] text-[11px] font-black ${
                    inventoryScope === "all" ? "bg-yellow-400 text-black" : "text-zinc-500"
                  }`}
                >
                  All ({products.length})
                </button>
                <button
                  type="button"
                  onClick={() => setInventoryScope("added")}
                  className={`px-2.5 py-1 rounded-[4px] text-[11px] font-black ${
                    inventoryScope === "added" ? "bg-yellow-400 text-black" : "text-zinc-500"
                  }`}
                >
                  Added ({config.customProducts.length})
                </button>
                <button
                  type="button"
                  onClick={() => setInventoryScope("low")}
                  className={`px-2.5 py-1 rounded-[4px] text-[11px] font-black ${
                    inventoryScope === "low" ? "bg-yellow-400 text-black" : "text-zinc-500"
                  }`}
                >
                  Low Stock ({lowStockCount})
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditingDraft(blankDraft())}
                className="px-4 py-2 rounded-[4px] bg-yellow-400 hover:bg-yellow-300 text-black font-black text-xs inline-flex items-center gap-1.5 transition"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Product
              </button>
              <Link
                href="/"
                className="px-3.5 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 font-black text-xs hover:border-yellow-400 transition"
              >
                View Storefront →
              </Link>
            </div>
          </div>

          {/* Bulk Percentage Discount Bar */}
          <div className="p-3.5 rounded-[4px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-[4px] bg-yellow-400 text-black flex items-center justify-center shrink-0">
                <Percent className="w-3.5 h-3.5" />
              </span>
              <div>
                <p className="text-xs font-black text-black dark:text-white">
                  Bulk Percentage Discount (% OFF)
                </p>
                <p className="text-[11px] text-zinc-500">
                  Set a % discount across All, Added Products, or any Category — auto-calculates selling prices from MRP.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Select products for bulk percentage discount"
                value={bulkTarget}
                onChange={(e) => setBulkTarget(e.target.value)}
                className="text-xs px-2.5 py-1.5 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-bold"
              >
                <option value="all">All Products</option>
                <option value="added">Added Products Only</option>
                {UNIQUE_CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    Category: {c.name}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-1">
                {[10, 25, 40, 50].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setBulkPercent(pct)}
                    className={`px-2 py-1 rounded-[4px] text-[10px] font-black border ${
                      bulkPercent === pct
                        ? "bg-yellow-400 text-black border-yellow-400"
                        : "bg-white dark:bg-zinc-900 border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1">
                <input
                  type="number"
                  min={0}
                  max={95}
                  value={bulkPercent}
                  onChange={(e) => setBulkPercent(clampPercent(Number(e.target.value)))}
                  aria-label="Bulk discount percentage"
                  className="w-16 px-2 py-1.5 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-black text-center"
                />
                <span className="text-xs font-black text-zinc-500">%</span>
              </div>

              <button
                type="button"
                onClick={applyBulkDiscount}
                className="px-3.5 py-1.5 rounded-[4px] bg-black dark:bg-yellow-400 text-yellow-400 dark:text-black text-xs font-black hover:opacity-90 transition"
              >
                Apply % Discount
              </button>
            </div>
          </div>

          {/* Products Table */}
          <div className="border border-zinc-200 dark:border-zinc-800 rounded-[4px] overflow-hidden bg-white dark:bg-zinc-950 shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 font-semibold uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Product Details</th>
                    <th className="py-3 px-4">MRP / Selling Price</th>
                    <th className="py-3 px-4">Discount %</th>
                    <th className="py-3 px-4">Stock Status</th>
                    <th className="py-3 px-4">Live Qty</th>
                    <th className="py-3 px-4 text-right">Manage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-10 text-center text-zinc-500">
                        No products match the current filter. Click{" "}
                        <button
                          type="button"
                          onClick={() => setEditingDraft(blankDraft())}
                          className="text-yellow-600 dark:text-yellow-400 font-black underline"
                        >
                          Add Product
                        </button>{" "}
                        to create one.
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((p) => {
                      const isAdded = customProductIds.has(p.id);
                      return (
                        <tr key={p.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/40">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <Image
                                src={p.image}
                                alt={p.title}
                                width={40}
                                height={40}
                                unoptimized={p.image.startsWith("http") || p.image.startsWith("data:")}
                                className="w-10 h-10 rounded-[4px] object-cover bg-zinc-100 dark:bg-zinc-800 shrink-0"
                              />
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <p className="font-bold text-zinc-900 dark:text-zinc-100 line-clamp-1">
                                    {p.title}
                                  </p>
                                  {isAdded && (
                                    <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded-[4px] bg-yellow-400 text-black">
                                      Added
                                    </span>
                                  )}
                                  {p.tag && (
                                    <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded-[4px] bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                                      {p.tag}
                                    </span>
                                  )}
                                </div>
                                <p className="text-[10px] text-zinc-400">
                                  {p.brand} · {p.category} · {p.compatibleModels[0]}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-black text-zinc-900 dark:text-zinc-100">
                              {formatINR(p.price)}
                            </div>
                            <div className="text-[10px] text-zinc-400 line-through">
                              {formatINR(p.mrp)}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-1">
                              <input
                                type="number"
                                min={0}
                                max={95}
                                value={p.discountPercent}
                                onChange={(e) =>
                                  updateInlineDiscountPercent(p, Number(e.target.value))
                                }
                                aria-label={`Discount percentage for ${p.title}`}
                                className="w-14 px-2 py-1 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-black text-center"
                              />
                              <span className="text-[11px] font-black text-emerald-600 dark:text-emerald-400">
                                % OFF
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <button
                              type="button"
                              onClick={() => toggleStock(p)}
                              className="flex items-center gap-1.5 cursor-pointer"
                            >
                              {p.inStock ? (
                                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-[4px]">
                                  In Stock
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 px-2 py-0.5 rounded-[4px]">
                                  Out of Stock
                                </span>
                              )}
                            </button>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => updateQuantity(p, -1)}
                                className="w-6 h-6 rounded-[4px] bg-zinc-100 dark:bg-zinc-800 font-bold flex items-center justify-center"
                              >
                                -
                              </button>
                              <span className="w-6 text-center font-bold">{p.stockQty}</span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(p, 1)}
                                className="w-6 h-6 rounded-[4px] bg-zinc-100 dark:bg-zinc-800 font-bold flex items-center justify-center"
                              >
                                +
                              </button>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setEditingDraft(draftFromProduct(p, config))}
                                className="px-2.5 py-1 rounded-[4px] border border-zinc-300 dark:border-zinc-700 hover:border-yellow-400 text-[11px] font-bold inline-flex items-center gap-1"
                              >
                                <Pencil className="w-3 h-3" /> Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteProduct(p)}
                                aria-label={`Delete ${p.title}`}
                                className="p-1.5 rounded-[4px] border border-zinc-200 dark:border-zinc-800 hover:border-red-500 hover:text-red-500 text-zinc-400"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Homepage Section Titles & Assigned Products */}
      {activeTab === "sections" && (
        <div className="space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-3 p-4 rounded-[4px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
            <div>
              <h2 className="text-sm font-black text-black dark:text-white">
                Manage Homepage Section Titles &amp; Assigned Products
              </h2>
              <p className="text-xs text-zinc-500">
                Edit section titles, optional badges, and pick any default or added product for each homepage slider.
              </p>
            </div>
            <button
              onClick={() => persistConfig(DEFAULT_STOREFRONT_CONFIG, "Reset All Defaults")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] border border-zinc-300 dark:border-zinc-700 text-xs font-bold hover:border-yellow-400"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset All Defaults
            </button>
          </div>

          <div className="space-y-4">
            {config.sections.map((sec) => {
              const isEnabled = sec.enabled !== false;
              const isFlash = sec.id === "flash";
              return (
                <div
                  key={sec.id}
                  className={`p-4 rounded-[4px] bg-white dark:bg-zinc-950 border space-y-3 transition-opacity ${
                    isEnabled
                      ? "border-zinc-200 dark:border-zinc-800"
                      : "border-zinc-200 dark:border-zinc-800 opacity-65"
                  }`}
                >
                  <div className="flex items-center justify-between flex-wrap gap-2 pb-2 border-b border-zinc-100 dark:border-zinc-900">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-black dark:text-white">
                        {sec.title}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-[4px] text-[10px] font-black uppercase ${
                          isEnabled
                            ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400"
                            : "bg-zinc-200 dark:bg-zinc-800 text-zinc-500"
                        }`}
                      >
                        {isEnabled ? "ON · Live" : "OFF · Hidden"}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      {isFlash && (
                        <>
                          <button
                            type="button"
                            onClick={() => selectFlashTopDeals(sec.id)}
                            className="px-2.5 py-1 rounded-[4px] border border-zinc-300 dark:border-zinc-700 hover:border-yellow-400 text-[11px] font-bold"
                          >
                            Auto-Pick 50%+ OFF
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleFlashCountdown(sec.id)}
                            className={`px-2.5 py-1 rounded-[4px] text-[11px] font-black border ${
                              sec.showCountdown !== false
                                ? "bg-yellow-400 text-black border-yellow-400"
                                : "bg-zinc-100 dark:bg-zinc-900 text-zinc-500 border-zinc-300 dark:border-zinc-700"
                            }`}
                          >
                            Timer: {sec.showCountdown !== false ? "ON" : "OFF"}
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleSectionEnabled(sec.id)}
                        className={`px-3 py-1 rounded-[4px] text-[11px] font-black transition-colors ${
                          isEnabled
                            ? "bg-emerald-500 hover:bg-emerald-400 text-white"
                            : "bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
                        }`}
                      >
                        {isEnabled ? "Turn OFF" : "Turn ON"}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">
                        Section Title
                      </label>
                      <input
                        type="text"
                        value={sec.title}
                        onChange={(e) => updateSectionField(sec.id, "title", e.target.value)}
                        className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">
                        Badge Label
                      </label>
                      <input
                        type="text"
                        value={sec.badge}
                        onChange={(e) => updateSectionField(sec.id, "badge", e.target.value)}
                        placeholder="Optional badge pill"
                        className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] font-black uppercase text-zinc-500 mb-2">
                      Products in &ldquo;{sec.title}&rdquo; ({sec.productIds.length} selected)
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {products.map((p) => {
                        const active = sec.productIds.includes(p.id);
                        const isAdded = customProductIds.has(p.id);
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => toggleSectionProduct(sec.id, p.id)}
                            className={`px-2.5 py-1 rounded-[4px] text-[11px] font-bold border transition-colors ${
                              active
                                ? "bg-yellow-400 text-black border-yellow-400"
                                : "bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-500"
                            }`}
                          >
                            {isAdded ? "[Added] " : ""}
                            {p.title.slice(0, 26)}
                            {p.title.length > 26 ? "..." : ""} ({p.discountPercent}% OFF)
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 3: Overall Discounts & Bundle Deals */}
      {activeTab === "discounts" && (
        <div className="space-y-5">
          <div className="p-4 sm:p-5 rounded-[4px] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h2 className="text-sm font-black text-black dark:text-white">
                  Overall Store Percentage Discounts &amp; Free Shipping Rules
                </h2>
                <p className="text-xs text-zinc-500">
                  Applies immediately across Header, /bundles, Cart Drawer, and /cart.
                </p>
              </div>
              <Link
                href="/bundles"
                className="px-3.5 py-1.5 rounded-[4px] bg-yellow-400 text-black text-xs font-black"
              >
                Preview /bundles →
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div>
                <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">
                  Buy 2 Discount (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={80}
                  value={config.discounts.buy2DiscountPercent}
                  onChange={(e) => updateDiscount("buy2DiscountPercent", Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-black"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">
                  Buy 3+ Discount (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={80}
                  value={config.discounts.buy3DiscountPercent}
                  onChange={(e) => updateDiscount("buy3DiscountPercent", Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-black"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">
                  Free Shipping (₹)
                </label>
                <input
                  type="number"
                  min={0}
                  step={50}
                  value={config.discounts.freeShippingThreshold}
                  onChange={(e) => updateDiscount("freeShippingThreshold", Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-black"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">
                  Promo Code
                </label>
                <input
                  type="text"
                  value={config.discounts.couponCode}
                  onChange={(e) => updateDiscount("couponCode", e.target.value.toUpperCase())}
                  className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-mono font-black uppercase"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">
                  Coupon Off (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={80}
                  value={config.discounts.couponPercent}
                  onChange={(e) => updateDiscount("couponPercent", Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-black"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-black text-black dark:text-white">
              Select Products Shown on /bundles ({config.bundleProductIds.length} active)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {products.map((p) => {
                const included = config.bundleProductIds.includes(p.id);
                return (
                  <div
                    key={p.id}
                    onClick={() => toggleBundleProduct(p.id)}
                    className={`cursor-pointer flex items-center justify-between gap-3 p-3 rounded-[4px] border transition-colors ${
                      included
                        ? "border-yellow-400 bg-yellow-400/10"
                        : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 opacity-65"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Image
                        src={p.image}
                        alt={p.title}
                        width={40}
                        height={40}
                        unoptimized={p.image.startsWith("http") || p.image.startsWith("data:")}
                        className="w-10 h-10 rounded-[4px] object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate">
                          {p.title}
                        </p>
                        <p className="text-[10px] text-zinc-500">
                          {formatINR(p.price)} ({p.discountPercent}% OFF) · {p.category}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-[4px] text-[10px] font-black shrink-0 ${
                        included
                          ? "bg-yellow-400 text-black"
                          : "bg-zinc-200 dark:bg-zinc-800 text-zinc-500"
                      }`}
                    >
                      {included ? "Included" : "Excluded"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Coupons */}
      {activeTab === "coupons" && (
        <div className="space-y-4">
          <div className="flex justify-between items-center flex-wrap gap-2">
            <p className="text-xs text-zinc-500">
              Create Percentage (%) or Flat (₹) promo coupons synced live with Cart &amp; Checkout Drawer.
            </p>
            <button
              type="button"
              onClick={() => setShowCouponForm((v) => !v)}
              className="px-4 py-2 rounded-[4px] bg-yellow-400 text-black font-black text-xs flex items-center gap-1.5 hover:bg-yellow-300 transition"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create New Promo Coupon</span>
            </button>
          </div>

          {showCouponForm && (
            <form
              onSubmit={handleCreateCoupon}
              className="p-4 rounded-[4px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 grid grid-cols-2 sm:grid-cols-5 gap-3 items-end animate-slide-down"
            >
              <div>
                <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">
                  Coupon Code
                </label>
                <input
                  type="text"
                  required
                  placeholder="VMOBILE20"
                  value={newCouponCode}
                  onChange={(e) => setNewCouponCode(e.target.value.toUpperCase())}
                  className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-mono font-black uppercase"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">
                  Discount Type
                </label>
                <select
                  value={newCouponType}
                  onChange={(e) => setNewCouponType(e.target.value as "percentage" | "flat")}
                  className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-bold"
                >
                  <option value="percentage">Percentage (%)</option>
                  <option value="flat">Flat Amount (₹)</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">
                  Value ({newCouponType === "percentage" ? "%" : "₹"})
                </label>
                <input
                  type="number"
                  min={1}
                  max={newCouponType === "percentage" ? 90 : 5000}
                  value={newCouponValue}
                  onChange={(e) => setNewCouponValue(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-black"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">
                  Min Order (₹)
                </label>
                <input
                  type="number"
                  min={0}
                  step={50}
                  value={newCouponMinOrder}
                  onChange={(e) => setNewCouponMinOrder(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-black"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-[4px] bg-black dark:bg-yellow-400 text-yellow-400 dark:text-black text-xs font-black"
              >
                Save Coupon
              </button>
            </form>
          )}

          <div className="border border-zinc-200 dark:border-zinc-800 rounded-[4px] overflow-hidden bg-white dark:bg-zinc-950 shadow-xs">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 font-semibold uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Coupon Code</th>
                  <th className="py-3 px-4">Discount</th>
                  <th className="py-3 px-4">Minimum Cart Value</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {config.coupons.map((c) => (
                  <tr key={c.code} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/40">
                    <td className="py-3 px-4 font-mono font-bold text-yellow-600 dark:text-yellow-400">
                      {c.code}
                    </td>
                    <td className="py-3 px-4 font-bold text-zinc-900 dark:text-zinc-100">
                      {c.discountType === "percentage" ? `${c.value}%` : formatINR(c.value)}
                    </td>
                    <td className="py-3 px-4 text-zinc-600 dark:text-zinc-400">
                      {formatINR(c.minOrder)}
                    </td>
                    <td className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() => toggleCouponStatus(c.code)}
                        className={`px-2 py-0.5 rounded-[4px] font-bold text-[10px] ${
                          c.status === "Active"
                            ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400"
                            : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500"
                        }`}
                      >
                        {c.status}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => deleteCoupon(c.code)}
                        aria-label={`Delete coupon ${c.code}`}
                        className="p-1.5 rounded-[4px] text-zinc-400 hover:text-red-500"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {editingDraft && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-product-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
        >
          <div
            aria-hidden="true"
            onClick={() => setEditingDraft(null)}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs animate-fade-in"
          />
          <form
            onSubmit={handleSaveDraft}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[4px] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-5 space-y-4 shadow-2xl animate-fade-up"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
              <div>
                <h2 id="admin-product-modal-title" className="text-base font-black text-black dark:text-white">
                  {editingDraft.isNew ? "Add New Product" : "Edit Product"}
                </h2>
                <p className="text-[11px] text-zinc-500">
                  Use MRP + Percentage (%) to auto-compute the live selling price.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingDraft(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-[4px] text-zinc-500 hover:text-black dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">
                  Product Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. MagSafe Matte Armor Case for iPhone 17 Pro"
                  value={editingDraft.title}
                  onChange={(e) => setEditingDraft({ ...editingDraft, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">
                  Brand
                </label>
                <select
                  value={editingDraft.brand}
                  onChange={(e) => setEditingDraft({ ...editingDraft, brand: e.target.value })}
                  className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-bold"
                >
                  {BRAND_OPTIONS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">
                  Category
                </label>
                <select
                  value={editingDraft.category}
                  onChange={(e) => setEditingDraft({ ...editingDraft, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-bold"
                >
                  {UNIQUE_CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2 p-3 rounded-[4px] bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2.5">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-[10px] font-black uppercase text-zinc-500">
                    Pricing &amp; Percentage Discount (% OFF)
                  </span>
                  <div className="flex items-center gap-1 flex-wrap">
                    {DISCOUNT_PRESETS.map((pct) => (
                      <button
                        key={pct}
                        type="button"
                        onClick={() =>
                          setEditingDraft({
                            ...editingDraft,
                            discountPercent: pct,
                            price: calcPriceFromDiscount(editingDraft.mrp, pct),
                          })
                        }
                        className={`px-2 py-0.5 rounded-[4px] text-[10px] font-black border ${
                          editingDraft.discountPercent === pct
                            ? "bg-yellow-400 text-black border-yellow-400"
                            : "bg-white dark:bg-zinc-950 border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300"
                        }`}
                      >
                        {pct}%
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 mb-1">
                      MRP (₹)
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={editingDraft.mrp}
                      onChange={(e) => {
                        const mrp = Math.max(1, Number(e.target.value));
                        setEditingDraft({
                          ...editingDraft,
                          mrp,
                          price: calcPriceFromDiscount(mrp, editingDraft.discountPercent),
                        });
                      }}
                      className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-xs font-black"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 mb-1">
                      Discount (%)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={95}
                      value={editingDraft.discountPercent}
                      onChange={(e) => {
                        const pct = clampPercent(Number(e.target.value));
                        setEditingDraft({
                          ...editingDraft,
                          discountPercent: pct,
                          price: calcPriceFromDiscount(editingDraft.mrp, pct),
                        });
                      }}
                      className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-xs font-black text-emerald-600 dark:text-emerald-400"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 mb-1">
                      Selling Price (₹)
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={editingDraft.price}
                      onChange={(e) => {
                        const price = Math.max(1, Number(e.target.value));
                        setEditingDraft({
                          ...editingDraft,
                          price,
                          discountPercent: calcDiscountFromPrice(editingDraft.mrp, price),
                        });
                      }}
                      className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-xs font-black"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">
                  Card Tag
                </label>
                <select
                  value={editingDraft.tag}
                  onChange={(e) =>
                    setEditingDraft({ ...editingDraft, tag: e.target.value as ProductTag })
                  }
                  className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-bold"
                >
                  {TAG_OPTIONS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">
                  Stock Quantity
                </label>
                <input
                  type="number"
                  min={0}
                  value={editingDraft.stockQty}
                  onChange={(e) => {
                    const qty = Math.max(0, Number(e.target.value));
                    setEditingDraft({ ...editingDraft, stockQty: qty, inStock: qty > 0 });
                  }}
                  className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-black"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">
                  Compatible Models (comma-separated)
                </label>
                <input
                  type="text"
                  value={editingDraft.compatibleModelsText}
                  onChange={(e) =>
                    setEditingDraft({ ...editingDraft, compatibleModelsText: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-semibold"
                />
              </div>

              <div className="sm:col-span-2 space-y-2">
                <label className="block text-[10px] font-black uppercase text-zinc-500">
                  Product Image (pick studio preset or paste image URL)
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {PRODUCT_IMAGE_PRESETS.map((preset) => (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() => setEditingDraft({ ...editingDraft, image: preset.url })}
                      className={`px-2 py-1 rounded-[4px] text-[10px] font-bold border ${
                        editingDraft.image === preset.url
                          ? "bg-yellow-400 text-black border-yellow-400"
                          : "bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-500"
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={editingDraft.image}
                  onChange={(e) => setEditingDraft({ ...editingDraft, image: e.target.value })}
                  className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-mono"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1.5">
                  Show In Storefront Sections &amp; Bundles
                </label>
                <div className="flex flex-wrap gap-2">
                  {config.sections.map((sec) => {
                    const checked = editingDraft.sectionIds.includes(sec.id);
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() =>
                          setEditingDraft({
                            ...editingDraft,
                            sectionIds: checked
                              ? editingDraft.sectionIds.filter((id) => id !== sec.id)
                              : [...editingDraft.sectionIds, sec.id],
                          })
                        }
                        className={`px-2.5 py-1 rounded-[4px] text-[11px] font-bold border ${
                          checked
                            ? "bg-yellow-400 text-black border-yellow-400"
                            : "bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-500"
                        }`}
                      >
                        {sec.title}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() =>
                      setEditingDraft({
                        ...editingDraft,
                        includeInBundles: !editingDraft.includeInBundles,
                      })
                    }
                    className={`px-2.5 py-1 rounded-[4px] text-[11px] font-bold border ${
                      editingDraft.includeInBundles
                        ? "bg-emerald-500 text-white border-emerald-500"
                        : "bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-500"
                    }`}
                  >
                    /bundles Offer Page
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-zinc-200 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => setEditingDraft(null)}
                className="px-4 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-[4px] bg-yellow-400 hover:bg-yellow-300 text-black text-xs font-black"
              >
                {editingDraft.isNew ? "Publish Product Live" : "Save Changes Live"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
