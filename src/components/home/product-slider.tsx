"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Clock, Flame, Sparkles, Tag, Zap } from "lucide-react";
import { Product } from "@/data/mock-data";
import { ProductCard } from "@/components/product/product-card";

interface ProductSliderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  iconName?: "sparkles" | "flame" | "tag" | "zap";
  products: Product[];
  viewAllHref?: string;
  showCountdown?: boolean;
}

const SLIDER_ICONS = {
  sparkles: Sparkles,
  flame: Flame,
  tag: Tag,
  zap: Zap,
};

export function ProductSlider({
  title,
  subtitle,
  badge,
  iconName = "sparkles",
  products,
  viewAllHref = "/shop",
  showCountdown = false,
}: ProductSliderProps) {
  const Icon = SLIDER_ICONS[iconName];
  const scrollRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ h: 6, m: 42, s: 18 });

  useEffect(() => {
    if (!showCountdown) return;
    const t = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { h: prev.h - 1, m: 59, s: 59 };
        return { h: 12, m: 0, s: 0 };
      });
    }, 1000);
    return () => clearInterval(t);
  }, [showCountdown]);

  useEffect(() => {
    if (paused) return;
    const el = scrollRef.current;
    if (!el) return;
    const timer = setInterval(() => {
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: 260, behavior: "smooth" });
      }
    }, 3600);
    return () => clearInterval(timer);
  }, [paused]);

  const scrollBy = (delta: number) => {
    scrollRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section
      className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setTimeout(() => setPaused(false), 2000)}
    >
      {/* Compact Header */}
      <div className="flex items-center justify-between gap-2 mb-2.5 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="w-6 h-6 rounded-[4px] bg-yellow-400 text-black flex items-center justify-center shrink-0">
            <Icon className="w-3.5 h-3.5" />
          </span>
          <h2 className="text-base sm:text-lg font-black text-black dark:text-white">
            {title}
          </h2>
          {badge && (
            <span className="px-2 py-0.5 rounded-[4px] bg-yellow-400 text-black text-[10px] font-black uppercase">
              {badge}
            </span>
          )}
          {subtitle && (
            <span className="hidden md:inline text-xs text-zinc-500">· {subtitle}</span>
          )}
          {showCountdown && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] bg-red-600 text-white text-[10px] font-mono font-black">
              <Clock className="w-3 h-3" />
              {String(timeLeft.h).padStart(2, "0")}:{String(timeLeft.m).padStart(2, "0")}:
              {String(timeLeft.s).padStart(2, "0")}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollBy(-280)}
            aria-label="Scroll left"
            className="hidden sm:flex w-7 h-7 rounded-[4px] border border-zinc-200 dark:border-zinc-800 items-center justify-center hover:border-yellow-400"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => scrollBy(280)}
            aria-label="Scroll right"
            className="hidden sm:flex w-7 h-7 rounded-[4px] border border-zinc-200 dark:border-zinc-800 items-center justify-center hover:border-yellow-400"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <Link
            href={viewAllHref}
            className="px-2.5 py-1 rounded-[4px] border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 text-[11px] font-black text-black dark:text-yellow-400 transition-colors"
          >
            View All →
          </Link>
        </div>
      </div>

      {/* Horizontal Auto-Scrolling Product Track */}
      <div
        ref={scrollRef}
        className="flex gap-2.5 sm:gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-none touch-pan-x pb-1"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="shrink-0 w-[48%] sm:w-[31%] md:w-[24%] lg:w-[19.2%] snap-start"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
