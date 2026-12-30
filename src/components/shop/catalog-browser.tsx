"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { BRANDS, Brand, CATEGORIES } from "@/data/mock-data";
import { useStorefrontConfig, useStorefrontProducts } from "@/lib/storefront-config";
import { ProductCard } from "@/components/product/product-card";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { BrandLogo } from "@/components/common/brand-logo";
import {
  matchesBrandProduct,
  matchesModelProduct,
  toModelSlug,
} from "@/lib/catalog-helpers";
import { SlidersHorizontal, X, Sparkles, ArrowRight, ArrowLeft, Palette, ShieldCheck } from "lucide-react";

interface CatalogBrowserProps {
  lockedBrand?: Brand;
  lockedModel?: string;
}

export function CatalogBrowser({ lockedBrand, lockedModel }: CatalogBrowserProps) {
  const searchParams = useSearchParams();
  const instanceKey = lockedBrand
    ? `brand-${lockedBrand.slug}-${lockedModel || "all"}`
    : `shop-${searchParams.toString()}`;

  return (
    <CatalogBrowserInner
      key={instanceKey}
      lockedBrand={lockedBrand}
      lockedModel={lockedModel}
      initialCategory={searchParams.get("category") || "all"}
      initialBrand={searchParams.get("brand") || "all"}
      initialModel={searchParams.get("model") || ""}
      initialQuery={searchParams.get("q") || ""}
    />
  );
}

interface CatalogBrowserInnerProps {
  lockedBrand?: Brand;
  lockedModel?: string;
  initialCategory: string;
  initialBrand: string;
  initialModel: string;
  initialQuery: string;
}

function CatalogBrowserInner({
  lockedBrand,
  lockedModel,
  initialCategory,
  initialBrand,
  initialModel,
  initialQuery,
}: CatalogBrowserInnerProps) {
  const router = useRouter();
  const products = useStorefrontProducts();
  const { discounts } = useStorefrontConfig();

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState(lockedBrand ? lockedBrand.slug : initialBrand);
  const [selectedModel, setSelectedModel] = useState(lockedModel || initialModel);
  const [queryFilter, setQueryFilter] = useState(initialQuery);
  const [maxPrice, setMaxPrice] = useState(3000);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "discount">("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileFiltersOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileFiltersOpen]);

  const activeBrandObj = useMemo(() => {
    if (lockedBrand) return lockedBrand;
    if (selectedBrand === "all") return undefined;
    return BRANDS.find(
      (b) =>
        b.slug === selectedBrand.toLowerCase() ||
        b.name.toLowerCase() === selectedBrand.toLowerCase()
    );
  }, [lockedBrand, selectedBrand]);

  const modelOptions = useMemo(() => {
    if (lockedBrand) return lockedBrand.models;
    if (activeBrandObj) return activeBrandObj.models;
    return BRANDS.flatMap((b) => b.models);
  }, [lockedBrand, activeBrandObj]);

  const effectiveModelLabel =
    selectedModel && selectedModel !== "all" ? selectedModel : "";

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (selectedCategory !== "all" && p.category !== selectedCategory) return false;

        if (activeBrandObj) {
          if (!matchesBrandProduct(p, activeBrandObj)) return false;
        } else if (
          selectedBrand !== "all" &&
          !p.brand.toLowerCase().includes(selectedBrand.toLowerCase())
        ) {
          return false;
        }

        if (selectedModel && selectedModel !== "all" && !matchesModelProduct(p, selectedModel)) {
          return false;
        }

        if (queryFilter) {
          const q = queryFilter.toLowerCase();
          const match =
            p.title.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.compatibleModels.some((m) => m.toLowerCase().includes(q)) ||
            p.features.some((f) => f.toLowerCase().includes(q));
          if (!match) return false;
        }

        if (p.price > maxPrice) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "discount") return b.discountPercent - a.discountPercent;
        return 0;
      });
  }, [products, selectedCategory, activeBrandObj, selectedBrand, selectedModel, maxPrice, queryFilter, sortBy]);

  const handleModelDropdownChange = (nextModel: string) => {
    if (lockedBrand) {
      const slugTarget = nextModel === "all" || !nextModel ? "all" : toModelSlug(nextModel);
      router.push(`/brand/${lockedBrand.slug}/${slugTarget}`);
      return;
    }
    setSelectedModel(nextModel);
  };

  const handleResetFilters = () => {
    setSelectedCategory("all");
    setMaxPrice(3000);
    setSortBy("featured");
    if (lockedBrand) {
      if (lockedModel && lockedModel !== "all") return;
      setSelectedModel("all");
      return;
    }
    setSelectedBrand("all");
    setSelectedModel("");
    setQueryFilter("");
  };

  const FilterSidebar = (
    <div className="space-y-6">
      <div>
        <h3 className="text-xs font-black uppercase tracking-wider text-zinc-500 mb-3">
          Categories
        </h3>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setMobileFiltersOpen(false);
            }}
            className={`w-full text-left px-3 py-2 rounded-[4px] text-xs font-bold transition-colors ${
              selectedCategory === "all"
                ? "bg-yellow-400 text-black"
                : "hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300"
            }`}
          >
            All Products
          </button>
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.slug);
                setMobileFiltersOpen(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-[4px] text-xs font-bold transition-colors ${
                selectedCategory === cat.slug
                  ? "bg-yellow-400 text-black"
                  : "hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-black uppercase tracking-wider text-zinc-500 mb-3">
          Phone Model
        </h3>
        <select
          aria-label="Filter by phone model"
          value={lockedModel === "all" ? "all" : selectedModel}
          onChange={(e) => handleModelDropdownChange(e.target.value)}
          className="w-full px-3 py-2 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs font-semibold text-zinc-900 dark:text-zinc-100"
        >
          <option value={lockedBrand ? "all" : ""}>
            All {lockedBrand ? `${lockedBrand.name} ` : ""}Models
          </option>
          {modelOptions.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-black uppercase tracking-wider text-zinc-500">
            Max Price
          </h3>
          <span className="text-xs font-black text-black dark:text-yellow-400">
            ₹{maxPrice}
          </span>
        </div>
        <input
          type="range"
          aria-label="Maximum price filter"
          min={150}
          max={3000}
          step={50}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-yellow-400 touch-none"
        />
      </div>

      <button
        type="button"
        onClick={handleResetFilters}
        className="w-full py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 text-xs font-bold hover:bg-zinc-100 dark:hover:bg-zinc-900 transition"
      >
        Reset Filters
      </button>
    </div>
  );

  const breadcrumbItems = lockedBrand
    ? [
        { label: "Brands", href: "/shop" },
        { label: lockedBrand.name, href: `/brand/${lockedBrand.slug}` },
        { label: effectiveModelLabel || `All ${lockedBrand.name}` },
      ]
    : [{ label: queryFilter ? `Search: ${queryFilter}` : "Shop" }];

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 py-4 space-y-4">
      <Breadcrumbs items={breadcrumbItems} />

      {/* Step 3 Dedicated Model Header OR Shop Brand Strip */}
      {lockedBrand ? (
        <div className="relative overflow-hidden rounded-[4px] bg-black text-white border border-zinc-800 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <Image
            src="/images/homepage-banner.jpg"
            alt={effectiveModelLabel || lockedBrand.name}
            fill
            className="object-cover opacity-20 pointer-events-none"
          />
          <div className="relative z-10 flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-[4px] bg-white border border-yellow-400/70 text-zinc-950 flex items-center justify-center shrink-0 p-2">
              <BrandLogo slug={lockedBrand.slug} className="w-8 h-8" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-yellow-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                Step 3 of 3 · {lockedBrand.name} Products
              </span>
              <h1 className="text-lg sm:text-2xl font-black leading-tight">
                {effectiveModelLabel
                  ? `${effectiveModelLabel} Cases, Glass & Gear`
                  : `All ${lockedBrand.name} Accessories`}
              </h1>
              <p className="text-xs text-zinc-300 mt-0.5">
                Showing {filteredProducts.length} compatible products
              </p>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-2">
            <Link
              href={`/brand/${lockedBrand.slug}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] bg-zinc-900 border border-zinc-700 hover:border-yellow-400 text-white text-xs font-black transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-yellow-400" />
              Change {lockedBrand.name} Model
            </Link>
            <Link
              href="/design-your-case"
              className="px-3.5 py-2 rounded-[4px] bg-yellow-400 hover:bg-yellow-300 text-black text-xs font-black transition-colors"
            >
              Custom Cover
            </Link>
          </div>
        </div>
      ) : (
        <div className="p-3 rounded-[4px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-2">
          <p className="text-[10px] font-black uppercase tracking-wider text-zinc-500">
            Step 1 · Choose Brand Wise (Pick Brand → Model → Products)
          </p>
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
            {BRANDS.map((b) => (
              <Link
                key={b.id}
                href={`/brand/${b.slug}`}
                className="shrink-0 inline-flex items-center gap-2 px-3 py-1.5 rounded-[4px] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 text-xs font-black text-zinc-900 dark:text-white transition-colors"
              >
                <BrandLogo slug={b.slug} className="h-4 w-auto max-w-[44px]" />
                <span>{b.name} →</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Promotional Banners */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <Link
          href="/bundles"
          className="group flex items-center justify-between px-4 py-3 rounded-[4px] bg-yellow-400 text-black hover:bg-yellow-300 transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 shrink-0" />
            <div>
              <p className="text-xs font-black">
                Buy 2 Get {discounts.buy2DiscountPercent}% OFF · Buy 3+ Get {discounts.buy3DiscountPercent}% OFF
              </p>
              <p className="text-[10px] font-bold opacity-80">
                Mix &amp; match{effectiveModelLabel ? ` for ${effectiveModelLabel}` : " bundle offers"}
              </p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
        </Link>

        <Link
          href="/design-your-case"
          className="group flex items-center justify-between px-4 py-3 rounded-[4px] bg-zinc-900 border border-zinc-800 hover:border-yellow-400 text-white transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <Palette className="w-4 h-4 text-yellow-400 shrink-0" />
            <div>
              <p className="text-xs font-black">
                Custom Photo Cover{effectiveModelLabel ? ` for ${effectiveModelLabel}` : ""}
              </p>
              <p className="text-[10px] text-zinc-400">2D Finger-friendly Customizer · ₹299</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-yellow-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      {/* Results Bar + Mobile Filter Drawer Toggle */}
      <div className="flex items-center justify-between gap-3">
        <div>
          {!lockedBrand && (
            <h1 className="text-xl sm:text-2xl font-black text-black dark:text-white">
              Shop Mobile Accessories
            </h1>
          )}
          <p className="text-xs text-zinc-500 font-semibold">
            Showing {filteredProducts.length} products
            {effectiveModelLabel ? ` for ${effectiveModelLabel}` : ""}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="px-3 py-2 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs font-bold"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="discount">Biggest Discount</option>
          </select>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] bg-black dark:bg-yellow-400 text-white dark:text-black text-xs font-black"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
        </div>
      </div>

      <div className="flex gap-6 items-start">
        {/* Left Sidebar Filter (Desktop) */}
        <aside className="hidden lg:block w-64 shrink-0 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[4px] p-5 sticky top-24">
          {FilterSidebar}
        </aside>

        {/* Responsive Product Grid */}
        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="p-12 text-center bg-zinc-50 dark:bg-zinc-900 rounded-[4px] border border-zinc-200 dark:border-zinc-800 space-y-2">
              <p className="text-sm font-bold text-zinc-600 dark:text-zinc-400">
                No products match your selected filters.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-xs font-black text-yellow-600 dark:text-yellow-400 underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div role="dialog" aria-modal="true" aria-label="Product filters" className="fixed inset-0 z-50 flex lg:hidden">
          <div
            aria-hidden="true"
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-black/60 animate-fade-in"
          />
          <div className="relative w-72 max-w-[85vw] bg-white dark:bg-[#0a0a0a] h-full p-5 overflow-y-auto z-10 animate-slide-left">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-black text-base">Filters</h2>
              <button
                type="button"
                aria-label="Close filters"
                onClick={() => setMobileFiltersOpen(false)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {FilterSidebar}
          </div>
        </div>
      )}
    </div>
  );
}
