"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CATEGORIES } from "@/data/mock-data";
import { ChevronLeft, ChevronRight } from "lucide-react";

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
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section id="categories-section" className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 py-4">
      <div className="flex items-center justify-between mb-3.5">
        <h2 className="text-base sm:text-lg font-black text-black dark:text-white">
          Shop by Category
        </h2>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollRef.current?.scrollBy({ left: -240, behavior: "smooth" })}
            aria-label="Scroll categories left"
            className="hidden sm:flex w-7 h-7 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-yellow-400 hover:bg-yellow-400 hover:text-black items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => scrollRef.current?.scrollBy({ left: 240, behavior: "smooth" })}
            aria-label="Scroll categories right"
            className="hidden sm:flex w-7 h-7 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-yellow-400 hover:bg-yellow-400 hover:text-black items-center justify-center transition-colors"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <Link
            href="/shop"
            className="px-2.5 py-1 rounded-[4px] border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 text-[11px] font-black text-black dark:text-yellow-400 transition-colors"
          >
            View All →
          </Link>
        </div>
      </div>

      {/* Borderless Floating Circular Category Bubbles with White Frame + Warm Yellow Ambient Shadow */}
      <div
        ref={scrollRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setTimeout(() => setPaused(false), 2000)}
        className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-none touch-auto py-2 px-1"
      >
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            href={cat.slug === "custom-covers" ? "/design-your-case" : `/shop?category=${cat.slug}`}
            className="group shrink-0 w-[82px] sm:w-[96px] lg:w-[104px] snap-start flex flex-col items-center text-center gap-2.5"
          >
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full p-1 bg-white ring-2 ring-white/90 group-hover:ring-yellow-400 shadow-[0_6px_22px_rgba(250,204,21,0.32)] group-hover:shadow-[0_8px_28px_rgba(250,204,21,0.58)] group-hover:-translate-y-1 transition-all duration-300">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-white">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="88px"
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
            </div>

            <h3 className="text-[11px] sm:text-xs font-black text-zinc-900 dark:text-zinc-100 leading-tight line-clamp-2 group-hover:text-yellow-500 dark:group-hover:text-yellow-400 transition-colors">
              {cat.name}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
