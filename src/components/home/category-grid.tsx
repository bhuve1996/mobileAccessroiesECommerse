"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CATEGORIES } from "@/data/mock-data";
import {
  Shield,
  Disc,
  Sparkles,
  Maximize2,
  EyeOff,
  Camera,
  Zap,
  Cable,
  Headphones,
  Watch,
  Compass,
  Palette,
} from "lucide-react";

const ICON_MAP: Record<string, typeof Shield> = {
  Shield,
  Disc,
  Sparkles,
  Maximize2,
  EyeOff,
  Camera,
  Zap,
  Cable,
  Headphones,
  Watch,
  Compass,
  Palette,
};

export function CategoryGrid() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const el = scrollRef.current;
    if (!el) return;
    const timer = setInterval(() => {
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: 220, behavior: "smooth" });
      }
    }, 3200);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section id="categories-section" className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-4">
      <div className="flex items-center justify-between mb-2.5">
        <h2 className="text-base sm:text-lg font-black text-black dark:text-white">
          Shop by Category
        </h2>
        <Link
          href="/shop"
          className="text-xs font-black text-yellow-600 dark:text-yellow-400 hover:underline"
        >
          View All →
        </Link>
      </div>

      {/* Horizontal auto-scrolling slider displaying 10+ categories cleanly on desktop & mobile */}
      <div
        ref={scrollRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setTimeout(() => setPaused(false), 2000)}
        className="flex gap-2 sm:gap-2.5 overflow-x-auto snap-x snap-mandatory scrollbar-none touch-pan-x pb-1"
      >
        {CATEGORIES.map((cat) => {
          const Icon = ICON_MAP[cat.iconName] || Shield;
          return (
            <Link
              key={cat.id}
              href={cat.slug === "custom-covers" ? "/design-your-case" : `/shop?category=${cat.slug}`}
              className="group shrink-0 w-[96px] sm:w-[112px] lg:w-[116px] snap-start bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 rounded-[4px] p-2 flex flex-col items-center text-center gap-1.5 transition-colors"
            >
              <div className="relative w-12 h-12 sm:w-14 sm:h-14">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-white dark:bg-zinc-900 ring-1 ring-zinc-200 dark:ring-zinc-800 group-hover:ring-yellow-400">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="64px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-[4px] bg-yellow-400 text-black flex items-center justify-center shadow-xs border border-black/10">
                  <Icon className="w-3 h-3" />
                </span>
              </div>
              <div className="w-full">
                <h3 className="text-[11px] font-black text-black dark:text-white leading-tight truncate group-hover:text-yellow-500">
                  {cat.name}
                </h3>
                <p className="text-[9px] text-zinc-500 truncate">{cat.count}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
