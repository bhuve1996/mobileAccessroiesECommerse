"use client";

import { Suspense, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { BRANDS, PRODUCTS } from "@/data/mock-data";
import { ProductCard } from "@/components/product/product-card";
import { Breadcrumbs } from "@/components/common/breadcrumbs";

function BrandPageContent() {
  const params = useParams<{ slug: string }>();
  const slug = (params?.slug || "apple").toLowerCase();

  const brand =
    BRANDS.find((b) => b.slug === slug || b.id === slug) || BRANDS[0];

  const [selectedModel, setSelectedModel] = useState<string>("all");

  const brandProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesBrand =
        p.brand.toLowerCase().includes(brand.name.toLowerCase()) ||
        p.brand === "Universal" ||
        p.compatibleModels.some((m) =>
          brand.models.some((bm) => m.toLowerCase().includes(bm.toLowerCase().split(" ")[0]))
        );
      if (!matchesBrand) return false;
      if (selectedModel !== "all") {
        return p.compatibleModels.some((m) =>
          m.toLowerCase().includes(selectedModel.toLowerCase())
        );
      }
      return true;
    });
  }, [brand, selectedModel]);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 space-y-5">
      <Breadcrumbs items={[{ label: "Brands", href: "/shop" }, { label: brand.name }]} />

      <div className="p-4 sm:p-6 rounded-[4px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{brand.logo}</span>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-black dark:text-white">
              {brand.name} Cases, Screenguards &amp; Gear
            </h1>
            <p className="text-xs text-zinc-500">{brand.tagline}</p>
          </div>
        </div>
        <Link
          href="/shop"
          className="px-4 py-2 rounded-[4px] bg-yellow-400 text-black text-xs font-black w-fit"
        >
          Browse All Products
        </Link>
      </div>

      {/* Model Filter Strip inside Brand Page */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setSelectedModel("all")}
          className={`px-3 py-1.5 rounded-[4px] text-xs font-black whitespace-nowrap border ${
            selectedModel === "all"
              ? "bg-yellow-400 text-black border-yellow-400"
              : "bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300"
          }`}
        >
          All {brand.name} Models
        </button>
        {brand.models.map((m) => (
          <button
            key={m}
            onClick={() => setSelectedModel(m)}
            className={`px-3 py-1.5 rounded-[4px] text-xs font-bold whitespace-nowrap border ${
              selectedModel === m
                ? "bg-yellow-400 text-black border-yellow-400"
                : "bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300"
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      {brandProducts.length === 0 ? (
        <div className="p-8 text-center rounded-[4px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs font-bold text-zinc-500">
          No specific accessories listed for {selectedModel} yet. Showing all {brand.name} gear instead.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {brandProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function BrandPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs">Loading brand...</div>}>
      <BrandPageContent />
    </Suspense>
  );
}
