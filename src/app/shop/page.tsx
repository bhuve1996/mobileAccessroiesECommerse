"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PRODUCTS, CATEGORIES, BRANDS } from "@/data/mock-data";
import { ProductCard } from "@/components/product/product-card";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { SlidersHorizontal, X } from "lucide-react";

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialModel = searchParams.get("model") || "";
  const initialBrand = searchParams.get("brand") || "all";
  const initialQuery = searchParams.get("q") || "";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [selectedModel, setSelectedModel] = useState(initialModel);
  const [maxPrice, setMaxPrice] = useState(3000);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "discount">("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(searchParams.get("category") || "all");
    setSelectedBrand(searchParams.get("brand") || "all");
    setSelectedModel(searchParams.get("model") || "");
  }, [searchParams]);

  const allModels = useMemo(() => {
    const list: string[] = [];
    BRANDS.forEach((b) => b.models.forEach((m) => list.push(m)));
    return list;
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (selectedCategory !== "all" && p.category !== selectedCategory) return false;
      if (selectedBrand !== "all" && !p.brand.toLowerCase().includes(selectedBrand.toLowerCase())) return false;
      if (
        selectedModel &&
        !p.compatibleModels.some((m) => m.toLowerCase().includes(selectedModel.toLowerCase()))
      ) {
        return false;
      }
      if (initialQuery) {
        const q = initialQuery.toLowerCase();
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
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "discount") return b.discountPercent - a.discountPercent;
      return 0;
    });
  }, [selectedCategory, selectedBrand, selectedModel, maxPrice, initialQuery, sortBy]);

  const FilterSidebar = (
    <div className="space-y-6">
      <div>
        <h3 className="text-xs font-black uppercase tracking-wider text-zinc-500 mb-3">
          Categories
        </h3>
        <div className="space-y-1.5">
          <button
            onClick={() => setSelectedCategory("all")}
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
              key={cat.id}
              onClick={() => setSelectedCategory(cat.slug)}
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
          value={selectedModel}
          onChange={(e) => setSelectedModel(e.target.value)}
          className="w-full px-3 py-2 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs font-semibold text-zinc-900 dark:text-zinc-100"
        >
          <option value="">All Models</option>
          {allModels.map((m) => (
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
          min={150}
          max={3000}
          step={50}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-yellow-400 touch-none"
        />
      </div>

      <button
        onClick={() => {
          setSelectedCategory("all");
          setSelectedBrand("all");
          setSelectedModel("");
          setMaxPrice(3000);
        }}
        className="w-full py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 text-xs font-bold hover:bg-zinc-100 dark:hover:bg-zinc-900 transition"
      >
        Reset Filters
      </button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5">
      <Breadcrumbs items={[{ label: "Shop" }]} />
      <div className="flex items-center justify-between mb-6 gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-black dark:text-white">
            Shop Mobile Accessories
          </h1>
          <p className="text-xs text-zinc-500">
            Showing {filteredProducts.length} products
            {selectedModel ? ` for ${selectedModel}` : ""}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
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

        {/* Horizontal 3-Grid Layout (2 on mobile, 3 on md/lg+) */}
        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="p-12 text-center bg-zinc-50 dark:bg-zinc-900 rounded-[4px] border border-zinc-200 dark:border-zinc-800">
              <p className="text-sm font-bold text-zinc-600 dark:text-zinc-400">
                No products match your selected filters.
              </p>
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
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-black/60"
          />
          <div className="relative w-72 max-w-[85vw] bg-white dark:bg-[#0a0a0a] h-full p-5 overflow-y-auto z-10">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-black text-base">Filters</h2>
              <button onClick={() => setMobileFiltersOpen(false)}>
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

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm">Loading shop...</div>}>
      <ShopContent />
    </Suspense>
  );
}
