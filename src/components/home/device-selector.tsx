"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BRANDS } from "@/data/mock-data";
import { useStorefrontProducts } from "@/lib/storefront-config";
import { BrandLogo } from "@/components/common/brand-logo";
import { toModelSlug } from "@/lib/catalog-helpers";
import { Search, ChevronLeft, ChevronRight, Smartphone } from "lucide-react";

export function DeviceSelector() {
  const router = useRouter();
  const allProducts = useStorefrontProducts();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (paused) return;
    const el = scrollRef.current;
    if (!el) return;
    const timer = setInterval(() => {
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: 200, behavior: "smooth" });
      }
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { brands: [], models: [], products: [] };

    const brands = BRANDS.filter(
      (b) => b.name.toLowerCase().includes(q) || b.tagline.toLowerCase().includes(q)
    ).slice(0, 3);

    const models: { brandName: string; brandSlug: string; model: string }[] = [];
    BRANDS.forEach((b) => {
      b.models.forEach((m) => {
        if (m.toLowerCase().includes(q) || b.name.toLowerCase().includes(q)) {
          models.push({ brandName: b.name, brandSlug: b.slug, model: m });
        }
      });
    });

    const products = allProducts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.compatibleModels.some((m) => m.toLowerCase().includes(q))
    ).slice(0, 3);

    return { brands, models: models.slice(0, 6), products };
  }, [allProducts, query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setFocused(false);
    router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <section id="device-selector" className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 py-3 sm:py-4">
      <div className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[4px] p-3 sm:p-4 space-y-3">
        {/* Header + Search Input with Live Model Suggestions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-[4px] bg-yellow-400 text-black flex items-center justify-center shrink-0">
              <Smartphone className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-black text-black dark:text-white leading-tight">
                Shop by Brand
              </h2>
            </div>
          </div>

          <div ref={boxRef} className="relative w-full sm:w-80 z-30">
            <form onSubmit={handleSearch} className="relative w-full">
              <input
                type="text"
                aria-label="Search phone model or brand"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setFocused(true);
                }}
                onFocus={() => setFocused(true)}
                placeholder="Search phone model (e.g. iPhone 17 Pro)..."
                className="w-full text-xs pl-8 pr-16 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <button
                type="submit"
                className="absolute right-1 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-[4px] bg-yellow-400 text-black text-[10px] font-black"
              >
                Find
              </button>
            </form>

            {focused && query.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[4px] shadow-2xl overflow-hidden z-40 max-h-80 overflow-y-auto animate-slide-down">
                {suggestions.brands.length === 0 &&
                suggestions.models.length === 0 &&
                suggestions.products.length === 0 ? (
                  <div className="p-3 text-xs text-zinc-500 text-center">
                    No matching models found. Press Find to search all gear.
                  </div>
                ) : (
                  <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {suggestions.brands.length > 0 && (
                      <div className="p-2">
                        <p className="px-2 py-0.5 text-[10px] font-black uppercase text-zinc-400">
                          Brands
                        </p>
                        {suggestions.brands.map((b) => (
                          <Link
                            key={b.id}
                            href={`/brand/${b.slug}`}
                            onClick={() => setFocused(false)}
                            className="flex items-center justify-between px-2.5 py-1.5 text-xs font-bold text-zinc-900 dark:text-zinc-100 hover:bg-yellow-400/20 rounded-[4px]"
                          >
                            <span className="flex items-center gap-2">
                              <BrandLogo slug={b.slug} className="w-6 h-4 shrink-0" />
                              {b.name}
                            </span>
                            <span className="text-[10px] text-yellow-500 font-black">
                              Select Model →
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}

                    {suggestions.models.length > 0 && (
                      <div className="p-2">
                        <p className="px-2 py-0.5 text-[10px] font-black uppercase text-zinc-400">
                          Phone Models (View Phone Page)
                        </p>
                        {suggestions.models.map((item) => (
                          <Link
                            key={`${item.brandSlug}-${item.model}`}
                            href={`/brand/${item.brandSlug}/${toModelSlug(item.model)}`}
                            onClick={() => setFocused(false)}
                            className="flex items-center justify-between px-2.5 py-1.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-yellow-400/20 rounded-[4px]"
                          >
                            <span>
                              <span className="text-zinc-400 mr-1.5">{item.brandName}</span>
                              {item.model}
                            </span>
                            <ChevronRight className="w-3.5 h-3.5 text-yellow-500" />
                          </Link>
                        ))}
                      </div>
                    )}

                    {suggestions.products.length > 0 && (
                      <div className="p-2">
                        <p className="px-2 py-0.5 text-[10px] font-black uppercase text-zinc-400">
                          Products
                        </p>
                        {suggestions.products.map((p) => (
                          <Link
                            key={p.id}
                            href={`/product/${p.id}`}
                            onClick={() => setFocused(false)}
                            className="flex items-center justify-between px-2.5 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-yellow-400/20 rounded-[4px]"
                          >
                            <span className="truncate pr-2">{p.title}</span>
                            <span className="font-black text-black dark:text-yellow-400 shrink-0">
                              ₹{p.price}
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Logo-Only Brand Tiles with Official Multi-Color Vector Logos */}
        <div className="relative flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollRef.current?.scrollBy({ left: -240, behavior: "smooth" })}
            aria-label="Scroll brands left"
            className="hidden sm:flex w-8 h-8 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-yellow-400 hover:bg-yellow-400 hover:text-black items-center justify-center shrink-0 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            ref={scrollRef}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setTimeout(() => setPaused(false), 2000)}
            className="flex-1 flex gap-2.5 sm:gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-none touch-auto py-0.5"
          >
            {BRANDS.map((brand) => (
              <Link
                key={brand.id}
                href={`/brand/${brand.slug}`}
                aria-label={`Shop ${brand.name}`}
                title={brand.name}
                className="group shrink-0 w-[104px] sm:w-[144px] h-[60px] sm:h-[72px] snap-start flex items-center justify-center px-3 rounded-[4px] bg-white border border-zinc-200 dark:border-zinc-700 hover:border-yellow-400 text-zinc-950 shadow-xs hover:shadow-[0_6px_18px_rgba(250,204,21,0.28)] hover:-translate-y-0.5 transition-all duration-200"
              >
                <BrandLogo
                  slug={brand.slug}
                  className="h-8 sm:h-9 w-auto max-w-[82px] sm:max-w-[104px] group-hover:scale-105 transition-transform duration-200"
                />
                <span className="sr-only">{brand.name}</span>
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollRef.current?.scrollBy({ left: 240, behavior: "smooth" })}
            aria-label="Scroll brands right"
            className="hidden sm:flex w-8 h-8 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-yellow-400 hover:bg-yellow-400 hover:text-black items-center justify-center shrink-0 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
