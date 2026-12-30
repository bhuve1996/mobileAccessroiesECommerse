"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, ArrowRight, BadgeCheck, ChevronLeft, ChevronRight } from "lucide-react";
import { CUSTOMER_REVIEWS } from "@/data/mock-data";

export function ReviewsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const el = scrollRef.current;
    if (!el) return;
    const interval = setInterval(() => {
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: 260, behavior: "smooth" });
      }
    }, 6800);
    return () => clearInterval(interval);
  }, [paused]);

  return (
    <section className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 py-3 sm:py-4">
      <div className="flex items-center justify-between mb-2.5">
        <div>
          <h2 className="text-base sm:text-lg font-black text-black dark:text-white">
            Customer Reviews
          </h2>
          <p className="text-[11px] text-zinc-500">4.9 ★ Rated by 10,000+ Verified Buyers</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollRef.current?.scrollBy({ left: -280, behavior: "smooth" })}
            aria-label="Scroll reviews left"
            className="hidden sm:flex w-7 h-7 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-yellow-400 hover:bg-yellow-400 hover:text-black items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => scrollRef.current?.scrollBy({ left: 280, behavior: "smooth" })}
            aria-label="Scroll reviews right"
            className="hidden sm:flex w-7 h-7 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-yellow-400 hover:bg-yellow-400 hover:text-black items-center justify-center transition-colors"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[4px] bg-black dark:bg-yellow-400 text-white dark:text-black text-[11px] font-black hover:opacity-90 transition"
          >
            View All <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Compact Auto-scrolling Reviews: 2 on mobile, 3 on tablet, 4 on desktop */}
      <div
        ref={scrollRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setTimeout(() => setPaused(false), 2000)}
        className="flex gap-2.5 sm:gap-3 overflow-x-auto snap-x snap-mandatory pb-1 scrollbar-none touch-auto"
      >
        {CUSTOMER_REVIEWS.map((rev) => (
          <div
            key={rev.id}
            className="shrink-0 w-[48%] md:w-[32%] lg:w-[24%] snap-start bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 rounded-[4px] p-2.5 sm:p-3 flex flex-col justify-between gap-2 transition-colors"
          >
            <div>
              <div className="relative h-24 sm:h-28 w-full rounded-[4px] overflow-hidden bg-zinc-100 dark:bg-zinc-900 mb-2">
                <Image
                  src={rev.photo}
                  alt={rev.productName}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center gap-0.5 mb-1">
                {Array.from({ length: rev.rating }).map((_, idx) => (
                  <Star key={idx} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-[11px] text-zinc-700 dark:text-zinc-300 line-clamp-2 leading-snug">
                &ldquo;{rev.text}&rdquo;
              </p>
            </div>

            <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-1.5">
              <div className="min-w-0">
                <p className="text-[11px] font-black text-black dark:text-white truncate">
                  {rev.name}
                </p>
                <p className="text-[9px] text-zinc-500 truncate">
                  {rev.city} · {rev.productName}
                </p>
              </div>
              <BadgeCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
