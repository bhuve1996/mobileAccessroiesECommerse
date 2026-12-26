"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, Headphones, Watch } from "lucide-react";
import { HERO_SLIDES } from "@/data/mock-data";

export function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [paused]);

  const scrollToSlide = (idx: number) => {
    const next = (idx + HERO_SLIDES.length) % HERO_SLIDES.length;
    setActiveIndex(next);
  };

  return (
    <section
      className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-2.5 pb-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Promo Tiles Strip: Wireless Audio & Watch Accessories with Thumbnails + Icons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2.5">
        <Link
          href="/shop?category=wireless-audio"
          className="group flex items-center justify-between gap-3 px-3 py-2 rounded-[4px] bg-zinc-900 border border-zinc-800 hover:border-yellow-400 text-white transition-colors"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-[4px] bg-yellow-400 text-black flex items-center justify-center shrink-0">
              <Headphones className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[9px] font-black uppercase tracking-wider text-yellow-400 block">
                Audio Deals · Flash Offer
              </span>
              <p className="text-xs font-black truncate">
                Wireless Audio Deals – Up to 40% OFF
              </p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-yellow-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
        </Link>

        <Link
          href="/shop?category=watch-accessories"
          className="group flex items-center justify-between gap-3 px-3 py-2 rounded-[4px] bg-yellow-400 border border-yellow-400 hover:bg-yellow-300 text-black transition-colors"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-[4px] bg-black text-yellow-400 flex items-center justify-center shrink-0">
              <Watch className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[9px] font-black uppercase tracking-wider text-black/80 block">
                Smartwatch Gear · Limited
              </span>
              <p className="text-xs font-black truncate">
                Watch Accessories – Up to 50% OFF
              </p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-black shrink-0 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      {/* Horizontal 9-Slide Auto-Scrolling Hero Slider */}
      <div className="relative overflow-hidden rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-black">
        <div
          ref={trackRef}
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {HERO_SLIDES.map((slide) => (
            <Link
              key={slide.id}
              href={slide.href}
              className="relative w-full shrink-0 h-44 sm:h-60 md:h-72 flex items-end p-4 sm:p-8 group"
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                sizes="(max-width: 768px) 100vw, 1280px"
                className="object-cover opacity-55 group-hover:scale-105 transition-transform duration-700"
                priority={slide.id === "slide-1"}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-transparent" />

              <div className="relative z-10 max-w-xl text-white space-y-1.5 sm:space-y-2">
                <span className="inline-block text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-[4px] bg-yellow-400 text-black">
                  {slide.badge}
                </span>
                <h2 className="text-lg sm:text-2xl md:text-3xl font-black leading-tight">
                  {slide.title}
                </h2>
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-zinc-200">
                  <span>{slide.subtitle}</span>
                  <span className="text-[11px] text-zinc-400 line-through">{slide.mrp}</span>
                </div>
                <span className="inline-flex items-center gap-1.5 mt-1 px-3.5 py-1.5 rounded-[4px] bg-yellow-400 text-black text-xs font-black">
                  Shop Now <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Left / Right Controls */}
        <button
          type="button"
          onClick={() => scrollToSlide(activeIndex - 1)}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-[4px] bg-black/70 hover:bg-yellow-400 text-white hover:text-black items-center justify-center transition-colors z-20"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => scrollToSlide(activeIndex + 1)}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-[4px] bg-black/70 hover:bg-yellow-400 text-white hover:text-black items-center justify-center transition-colors z-20"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-2.5 right-3 sm:right-5 flex items-center gap-1.5 z-20">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Go to slide ${idx + 1}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-1.5 rounded-[4px] transition-all ${
                idx === activeIndex ? "w-5 bg-yellow-400" : "w-1.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
