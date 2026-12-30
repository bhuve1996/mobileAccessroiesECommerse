"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { BRANDS } from "@/data/mock-data";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { BrandLogo } from "@/components/common/brand-logo";
import { useStorefrontConfig, useStorefrontProducts } from "@/lib/storefront-config";
import {
  getModelSeriesBuckets,
  matchesBrandProduct,
  matchesModelProduct,
  resolveBrand,
  toModelSlug,
} from "@/lib/catalog-helpers";
import {
  Sparkles,
  Palette,
  ArrowRight,
  ShieldCheck,
  Smartphone,
  Search,
  X,
} from "lucide-react";

function BrandModelStepContent() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const brand = resolveBrand(params?.slug || "apple");

  const [modelQuery, setModelQuery] = useState("");
  const [selectedSeries, setSelectedSeries] = useState("all");
  const { discounts } = useStorefrontConfig();
  const allProducts = useStorefrontProducts();

  // Redirect legacy ?model=... URLs directly into Step 3 dedicated model page
  useEffect(() => {
    const legacyModel = searchParams.get("model");
    if (legacyModel) {
      router.replace(`/brand/${brand.slug}/${toModelSlug(legacyModel)}`);
    }
  }, [brand.slug, router, searchParams]);

  const seriesBuckets = useMemo(() => getModelSeriesBuckets(brand), [brand]);
  const showSeriesTabs = seriesBuckets.length > 1 && brand.models.length > 5;

  const brandProducts = useMemo(
    () => allProducts.filter((p) => matchesBrandProduct(p, brand)),
    [allProducts, brand]
  );

  const visibleModels = useMemo(() => {
    const q = modelQuery.trim().toLowerCase();
    const baseList =
      selectedSeries === "all" || !showSeriesTabs
        ? brand.models
        : seriesBuckets.find((s) => s.label === selectedSeries)?.models || brand.models;

    return q ? baseList.filter((m) => m.toLowerCase().includes(q)) : baseList;
  }, [brand.models, modelQuery, selectedSeries, seriesBuckets, showSeriesTabs]);

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 py-4 space-y-4">
      <Breadcrumbs
        items={[
          { label: "Brands", href: "/shop" },
          { label: brand.name },
        ]}
      />

      {/* Brand Hero Banner — Step 2 Overview */}
      <div className="relative overflow-hidden rounded-[4px] bg-black text-white border border-zinc-800 p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <Image
          src="/images/homepage-banner.jpg"
          alt={brand.name}
          fill
          className="object-cover opacity-25 pointer-events-none"
        />
        <div className="relative z-10 flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-[4px] bg-white border border-yellow-400/70 text-zinc-950 flex items-center justify-center shrink-0 p-2">
            <BrandLogo slug={brand.slug} className="w-10 h-10" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-yellow-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              Step 2 of 3 · Select Your {brand.name} Model
            </span>
            <h1 className="text-xl sm:text-2xl font-black leading-tight">
              Which {brand.name} Device Do You Have?
            </h1>
            <p className="text-xs text-zinc-300 mt-0.5">
              Tap your model to open all compatible cases, glass &amp; accessories with filters.
            </p>
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap gap-2">
          <Link
            href={`/brand/${brand.slug}/all`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] bg-yellow-400 hover:bg-yellow-300 text-black text-xs font-black transition-colors"
          >
            Browse All {brand.name} ({brandProducts.length})
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/design-your-case"
            className="px-4 py-2 rounded-[4px] bg-zinc-900 border border-zinc-700 hover:border-yellow-400 text-white text-xs font-black transition-colors"
          >
            Customise Case
          </Link>
        </div>
      </div>

      {/* Step 1 Brand Switcher Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {BRANDS.map((b) => (
          <Link
            key={b.id}
            href={`/brand/${b.slug}`}
            className={`shrink-0 inline-flex items-center gap-2 px-3 py-2 rounded-[4px] text-xs font-black border transition-colors ${
              b.slug === brand.slug
                ? "bg-yellow-400 text-black border-yellow-400"
                : "bg-zinc-900 text-white border-zinc-800 hover:border-yellow-400"
            }`}
          >
            <BrandLogo slug={b.slug} className="h-4 w-auto max-w-[44px]" />
            <span>{b.name}</span>
          </Link>
        ))}
      </div>

      {/* Step 2 Dedicated Model Selector (Search + Series Tabs + Clean Click-Through Model Tiles) */}
      <div className="p-3.5 sm:p-5 rounded-[4px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <h2 className="text-sm sm:text-base font-black text-black dark:text-white flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-yellow-500" />
              Select Your {brand.name} Model
            </h2>
            <p className="text-[11px] text-zinc-500">
              {brand.models.length} models supported · Selecting a model opens filtered products
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <input
              type="text"
              aria-label={`Search ${brand.name} model`}
              value={modelQuery}
              onChange={(e) => setModelQuery(e.target.value)}
              placeholder={`Search ${brand.name} model...`}
              className="w-full text-xs pl-8 pr-8 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            {modelQuery && (
              <button
                type="button"
                aria-label="Clear model search"
                onClick={() => setModelQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Series Grouping Tabs */}
        {showSeriesTabs && (
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
            <button
              type="button"
              onClick={() => setSelectedSeries("all")}
              className={`px-3 py-1 rounded-[4px] text-xs font-black whitespace-nowrap border transition-colors ${
                selectedSeries === "all"
                  ? "bg-yellow-400 text-black border-yellow-400"
                  : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-yellow-400"
              }`}
            >
              All ({brand.models.length})
            </button>
            {seriesBuckets.map((bucket) => (
              <button
                type="button"
                key={bucket.label}
                onClick={() => setSelectedSeries(bucket.label)}
                className={`px-3 py-1 rounded-[4px] text-xs font-bold whitespace-nowrap border transition-colors ${
                  selectedSeries === bucket.label
                    ? "bg-yellow-400 text-black border-yellow-400"
                    : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-yellow-400"
                }`}
              >
                {bucket.label} ({bucket.models.length})
              </button>
            ))}
          </div>
        )}

        {/* Model Selection Grid -> Navigates to Dedicated Step 3 Page */}
        {visibleModels.length === 0 ? (
          <div className="p-6 text-center rounded-[4px] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 space-y-2">
            <p>No {brand.name} models matched &ldquo;{modelQuery}&rdquo;.</p>
            <button
              type="button"
              onClick={() => {
                setModelQuery("");
                setSelectedSeries("all");
              }}
              className="text-yellow-600 dark:text-yellow-400 font-black underline"
            >
              Show all {brand.name} models
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
            {!modelQuery && selectedSeries === "all" && (
              <Link
                href={`/brand/${brand.slug}/all`}
                className="group p-3 rounded-[4px] border border-yellow-400/70 bg-yellow-400/10 hover:bg-yellow-400 text-black dark:text-white dark:hover:text-black flex items-center justify-between gap-2 transition-all"
              >
                <div className="min-w-0">
                  <p className="text-xs font-black truncate">All {brand.name}</p>
                  <p className="text-[10px] opacity-80">{brandProducts.length} Products →</p>
                </div>
                <BrandLogo slug={brand.slug} className="w-5 h-5 shrink-0" />
              </Link>
            )}

            {visibleModels.map((model) => {
              const count = brandProducts.filter((p) => matchesModelProduct(p, model)).length;
              return (
                <Link
                  key={model}
                  href={`/brand/${brand.slug}/${toModelSlug(model)}`}
                  className="group p-3 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-yellow-400 hover:bg-yellow-400/10 text-zinc-900 dark:text-zinc-100 flex items-center justify-between gap-2 transition-all"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-black truncate group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">
                      {model}
                    </p>
                    <p className="text-[10px] text-zinc-500">
                      {count} Products
                    </p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-yellow-500 group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Promo Banners */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <Link
          href="/bundles"
          className="group flex items-center justify-between px-4 py-3 rounded-[4px] bg-yellow-400 text-black hover:bg-yellow-300 transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 shrink-0" />
            <div>
              <p className="text-xs font-black">
                Mix &amp; Match Bundle: Buy 2 ({discounts.buy2DiscountPercent}% OFF) · Buy 3+ ({discounts.buy3DiscountPercent}% OFF)
              </p>
              <p className="text-[10px] font-bold opacity-80">
                Works across all {brand.name} covers, glass &amp; cables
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
                Custom Photo Cover for {brand.name}
              </p>
              <p className="text-[10px] text-zinc-400">
                Upload your own picture &amp; drag text · ₹299 only
              </p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-yellow-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
}

export default function BrandPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs">Loading brand models...</div>}>
      <BrandModelStepContent />
    </Suspense>
  );
}
