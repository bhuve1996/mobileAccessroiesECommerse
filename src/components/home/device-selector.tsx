"use client";

import { useState } from "react";
import Link from "next/link";
import { BRANDS } from "@/data/mock-data";
import { Smartphone, ChevronRight } from "lucide-react";

export function DeviceSelector() {
  const [activeBrandId, setActiveBrandId] = useState(BRANDS[0].id);
  const activeBrand = BRANDS.find((b) => b.id === activeBrandId) || BRANDS[0];

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4">
      <div className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-yellow-400 text-black flex items-center justify-center shrink-0">
              <Smartphone className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-black text-black dark:text-white leading-tight">
                Shop by Your Phone Model
              </h2>
              <p className="text-[11px] text-zinc-500">
                Select your brand &amp; model for an exact fit
              </p>
            </div>
          </div>

          {/* Brand Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {BRANDS.map((brand) => (
              <button
                key={brand.id}
                onClick={() => setActiveBrandId(brand.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-black whitespace-nowrap transition-all ${
                  activeBrandId === brand.id
                    ? "bg-black dark:bg-yellow-400 text-yellow-400 dark:text-black shadow-xs"
                    : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400"
                }`}
              >
                <span className="mr-1">{brand.logo}</span>
                {brand.name}
              </button>
            ))}
          </div>
        </div>

        {/* Model Pills */}
        <div className="flex flex-wrap gap-2">
          {activeBrand.models.map((model) => (
            <Link
              key={model}
              href={`/shop?model=${encodeURIComponent(model)}`}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 hover:bg-yellow-400/15 text-xs font-bold text-zinc-800 dark:text-zinc-200 transition-all"
            >
              <span>{model}</span>
              <ChevronRight className="w-3 h-3 text-zinc-400" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
