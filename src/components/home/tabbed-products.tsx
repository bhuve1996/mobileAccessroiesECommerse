"use client";

import { useState } from "react";
import { PRODUCTS } from "@/data/mock-data";
import { ProductCard } from "@/components/product/product-card";
import Link from "next/link";
import { ArrowRight, Sparkles, Flame } from "lucide-react";

export function TabbedProducts() {
  const [topTab, setTopTab] = useState<"latest" | "trending">("latest");
  const [bottomTab, setBottomTab] = useState<"bestseller" | "pricedrop">("bestseller");

  const topProducts =
    topTab === "latest"
      ? [...PRODUCTS].reverse().slice(0, 5)
      : PRODUCTS.filter((p) => p.tag === "Trending" || p.tag === "Bestseller").slice(0, 5);

  const bottomProducts =
    bottomTab === "bestseller"
      ? PRODUCTS.filter((p) => p.rating >= 4.7).slice(0, 5)
      : [...PRODUCTS].sort((a, b) => b.discountPercent - a.discountPercent).slice(0, 5);

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 space-y-12 py-6">
      {/* Section 1: Latest & Trending */}
      <section>
        <div className="flex items-end justify-between gap-4 mb-5 flex-wrap">
          <div>
            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-yellow-600 dark:text-yellow-400 mb-1">
              <Sparkles className="w-3 h-3" /> Fresh Arrivals
            </span>
            <div className="flex items-center gap-2 bg-zinc-100 dark:bg-zinc-900 p-1 rounded-2xl border border-zinc-200 dark:border-zinc-800">
              <button
                onClick={() => setTopTab("latest")}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all ${
                  topTab === "latest"
                    ? "bg-yellow-400 text-black shadow-xs"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
                }`}
              >
                Latest Drops
              </button>
              <button
                onClick={() => setTopTab("trending")}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all ${
                  topTab === "trending"
                    ? "bg-yellow-400 text-black shadow-xs"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
                }`}
              >
                Trending Now
              </button>
            </div>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 text-xs font-black text-black dark:text-white transition-colors"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 5 on xl, 4 on lg, 3 on md, 2 on mobile */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {topProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Section 2: Best Seller & Price Drop */}
      <section>
        <div className="flex items-end justify-between gap-4 mb-5 flex-wrap">
          <div>
            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-yellow-600 dark:text-yellow-400 mb-1">
              <Flame className="w-3 h-3" /> Top Picks &amp; Deals
            </span>
            <div className="flex items-center gap-2 bg-zinc-100 dark:bg-zinc-900 p-1 rounded-2xl border border-zinc-200 dark:border-zinc-800">
              <button
                onClick={() => setBottomTab("bestseller")}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all ${
                  bottomTab === "bestseller"
                    ? "bg-black dark:bg-yellow-400 text-yellow-400 dark:text-black shadow-xs"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
                }`}
              >
                Best Sellers
              </button>
              <button
                onClick={() => setBottomTab("pricedrop")}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all ${
                  bottomTab === "pricedrop"
                    ? "bg-black dark:bg-yellow-400 text-yellow-400 dark:text-black shadow-xs"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
                }`}
              >
                Price Drop 🔥
              </button>
            </div>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 text-xs font-black text-black dark:text-white transition-colors"
          >
            Shop All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {bottomProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
