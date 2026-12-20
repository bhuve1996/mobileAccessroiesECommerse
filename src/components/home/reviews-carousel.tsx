"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, ArrowRight, BadgeCheck } from "lucide-react";
import { CUSTOMER_REVIEWS } from "@/data/mock-data";

export function ReviewsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const interval = setInterval(() => {
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: 280, behavior: "smooth" });
      }
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8">
      <div className="flex items-end justify-between mb-5">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-yellow-600 dark:text-yellow-400">
            Verified Buyers
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-black dark:text-white">
            Customer Reviews
          </h2>
          <p className="text-xs text-zinc-500">4.9 ★ Rated by 10,000+ Happy Customers</p>
        </div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-black dark:bg-yellow-400 text-white dark:text-black text-xs font-black hover:opacity-90 transition"
        >
          View All <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Swipeable & Auto-scrolling: 2 on mobile, 3 on tablet, 4 on desktop */}
      <div
        ref={scrollRef}
        className="flex gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory pb-2 scrollbar-none"
      >
        {CUSTOMER_REVIEWS.map((rev) => (
          <div
            key={rev.id}
            className="shrink-0 w-[48%] md:w-[32%] lg:w-[24%] snap-start bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 rounded-2xl p-3 sm:p-4 flex flex-col justify-between gap-3 shadow-xs transition-colors"
          >
            <div>
              <div className="relative h-32 sm:h-36 w-full rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 mb-3">
                <Image
                  src={rev.photo}
                  alt={rev.productName}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex items-center gap-0.5 mb-2">
                {Array.from({ length: rev.rating }).map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 line-clamp-3 leading-relaxed">
                &ldquo;{rev.text}&rdquo;
              </p>
            </div>

            <div className="pt-2.5 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-black text-black dark:text-white truncate">
                  {rev.name}
                </p>
                <p className="text-[10px] text-zinc-500 truncate">
                  {rev.city} · {rev.productName}
                </p>
              </div>
              <BadgeCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
