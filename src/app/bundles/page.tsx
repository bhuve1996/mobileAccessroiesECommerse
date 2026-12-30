"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CATEGORIES } from "@/data/mock-data";
import { ProductCard } from "@/components/product/product-card";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { useCartStore } from "@/lib/cart-store";
import { useStorefrontConfig, useStorefrontProducts } from "@/lib/storefront-config";
import { Sparkles, ShoppingBag, ArrowRight, CheckCircle2 } from "lucide-react";

export default function BundlesLandingPage() {
  const { items, totalPrice } = useCartStore();
  const { bundleProductIds, discounts } = useStorefrontConfig();
  const products = useStorefrontProducts();
  const [selectedCategory, setSelectedCategory] = useState("all");

  const bundleProducts = useMemo(() => {
    const base = products.filter((p) => bundleProductIds.includes(p.id));
    if (selectedCategory === "all") return base;
    return base.filter((p) => p.category === selectedCategory);
  }, [products, bundleProductIds, selectedCategory]);

  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = totalPrice();
  const discountRate =
    totalQty >= 3
      ? discounts.buy3DiscountPercent / 100
      : totalQty === 2
      ? discounts.buy2DiscountPercent / 100
      : 0;
  const savedAmount = Math.round(subtotal * discountRate);

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 py-4 space-y-5">
      <Breadcrumbs
        items={[
          {
            label: `Bundle & Save (Buy 2 ${discounts.buy2DiscountPercent}% / Buy 3+ ${discounts.buy3DiscountPercent}%)`,
          },
        ]}
      />

      {/* Hero Offer Banner */}
      <div className="rounded-[4px] bg-black text-white border border-zinc-800 p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-yellow-400 text-black text-[10px] font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Mix &amp; Match Bundle Offer
          </span>
          <h1 className="text-xl sm:text-3xl font-black leading-tight">
            Buy 2 Get <span className="text-yellow-400">{discounts.buy2DiscountPercent}% OFF</span> · Buy 3+ Get{" "}
            <span className="text-yellow-400">{discounts.buy3DiscountPercent}% OFF</span>
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl">
            Mix any cases, screenguards, wireless audio, watch gear, or chargers below. Your bundle discount is applied automatically in the cart.
          </p>
        </div>

        {/* Live Cart Tier Status Box */}
        <div className="w-full lg:w-80 p-3.5 rounded-[4px] bg-zinc-900 border border-zinc-800 space-y-2.5 shrink-0">
          <div className="flex items-center justify-between text-xs font-bold">
            <span>Items in Bag: {totalQty}</span>
            {discountRate > 0 ? (
              <span className="text-emerald-400 flex items-center gap-1 font-black">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {Math.round(discountRate * 100)}% OFF Unlocked!
              </span>
            ) : (
              <span className="text-yellow-400 font-black">
                Add {Math.max(1, 2 - totalQty)} more for {discounts.buy2DiscountPercent}% OFF
              </span>
            )}
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-[10px] font-black text-center">
            <div
              className={`py-1.5 rounded-[4px] border ${
                totalQty >= 1
                  ? "bg-zinc-800 border-yellow-400 text-white"
                  : "border-zinc-800 text-zinc-500"
              }`}
            >
              1 Item
            </div>
            <div
              className={`py-1.5 rounded-[4px] border ${
                totalQty >= 2
                  ? "bg-yellow-400 border-yellow-400 text-black"
                  : "border-zinc-800 text-zinc-500"
              }`}
            >
              2 Items ({discounts.buy2DiscountPercent}%)
            </div>
            <div
              className={`py-1.5 rounded-[4px] border ${
                totalQty >= 3
                  ? "bg-emerald-500 border-emerald-500 text-white"
                  : "border-zinc-800 text-zinc-500"
              }`}
            >
              3+ Items ({discounts.buy3DiscountPercent}%)
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <div className="text-xs">
              <span className="text-zinc-400 block text-[10px]">Bundle Savings</span>
              <span className="font-black text-yellow-400">₹{savedAmount} saved</span>
            </div>
            <Link
              href="/cart"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] bg-yellow-400 hover:bg-yellow-300 text-black text-xs font-black transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              View Cart
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Category Filter Strip */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-3 py-1.5 rounded-[4px] text-xs font-black whitespace-nowrap border transition-colors ${
              selectedCategory === "all"
                ? "bg-yellow-400 text-black border-yellow-400"
                : "bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300"
            }`}
          >
            All Bundle Gear
          </button>
          {CATEGORIES.slice(0, 8).map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-3 py-1.5 rounded-[4px] text-xs font-bold whitespace-nowrap border transition-colors ${
                selectedCategory === cat.slug
                  ? "bg-yellow-400 text-black border-yellow-400"
                  : "bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <span className="text-[11px] font-semibold text-zinc-500">
          Showing {bundleProducts.length} eligible items
        </span>
      </div>

      {/* Bundle Products Grid */}
      {bundleProducts.length === 0 ? (
        <div className="p-10 text-center rounded-[4px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs font-bold text-zinc-500">
          No bundle products selected in this category. Manage bundle items in{" "}
          <Link href="/admin" className="text-yellow-500 underline">
            Admin Dashboard
          </Link>
          .
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
          {bundleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
