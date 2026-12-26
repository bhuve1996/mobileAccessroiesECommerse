"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BRANDS } from "@/data/mock-data";
import { Search, ChevronRight, Smartphone } from "lucide-react";

export function DeviceSelector() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [paused, setPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (paused) return;
    const el = scrollRef.current;
    if (!el) return;
    const timer = setInterval(() => {
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: 180, behavior: "smooth" });
      }
    }, 3000);
    return () => clearInterval(timer);
  }, [paused]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <section id="device-selector" className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-4">
      <div className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[4px] p-3 sm:p-4 space-y-3">
        {/* Compact Header + SastaCover-style Search Input */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-[4px] bg-yellow-400 text-black flex items-center justify-center shrink-0">
              <Smartphone className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-black text-black dark:text-white leading-tight">
                Shop by Brand
              </h2>
              <p className="text-[11px] text-zinc-500">
                Select your brand or search your phone model
              </p>
            </div>
          </div>

          <form onSubmit={handleSearch} className="relative w-full sm:w-72">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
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
        </div>

        {/* Horizontal Auto-Scrolling Brand Cards (direct navigation to /brand/[slug]) */}
        <div
          ref={scrollRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setTimeout(() => setPaused(false), 2000)}
          className="flex gap-2.5 overflow-x-auto snap-x snap-mandatory scrollbar-none touch-pan-x pb-0.5"
        >
          {BRANDS.map((brand) => (
            <Link
              key={brand.id}
              href={`/brand/${brand.slug}`}
              className="group shrink-0 w-[138px] sm:w-[156px] snap-start flex items-center justify-between gap-2 px-3 py-2.5 rounded-[4px] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 hover:bg-yellow-400/10 transition-colors"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-base shrink-0">{brand.logo}</span>
                <div className="min-w-0">
                  <p className="text-xs font-black text-black dark:text-white truncate group-hover:text-yellow-500">
                    {brand.name}
                  </p>
                  <p className="text-[9px] text-zinc-500 truncate">{brand.tagline}</p>
                </div>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-yellow-400 shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
