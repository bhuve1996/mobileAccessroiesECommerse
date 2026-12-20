"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Flame, Sparkles, ShieldCheck } from "lucide-react";

const SLIDES = [
  {
    id: "s1",
    badge: "BESTSELLER · 56% OFF",
    title: "MagSafe Anti-Yellowing",
    subtitle: "iPhone 17 Pro · ₹180",
    mrp: "₹410",
    href: "/product/magsafe-anti-yellowing-iphone-17-pro",
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800&auto=format&fit=crop&q=80",
    bg: "bg-zinc-950 text-white",
    icon: Flame,
  },
  {
    id: "s2",
    badge: "CUSTOM STUDIO",
    title: "Design Your Own Case",
    subtitle: "Upload Photo & Text · ₹299",
    mrp: "₹599",
    href: "/design-your-case",
    image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=800&auto=format&fit=crop&q=80",
    bg: "bg-yellow-400 text-black",
    icon: Sparkles,
  },
  {
    id: "s3",
    badge: "9H EDGE-TO-EDGE",
    title: "Privacy Screenguards",
    subtitle: "Zero-Bubble Kit · ₹199",
    mrp: "₹499",
    href: "/shop?category=tempered-glass",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80",
    bg: "bg-zinc-900 text-white",
    icon: ShieldCheck,
  },
];

export function HeroBanner() {
  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4 pb-6">
      {/* Desktop: 3-column editorial showcase | Mobile: 2-in-view slim horizontal scroll */}
      <div className="flex md:grid md:grid-cols-3 gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-1">
        {SLIDES.map((slide) => {
          const Icon = slide.icon;
          return (
            <Link
              key={slide.id}
              href={slide.href}
              className={`group relative shrink-0 w-[48%] sm:w-[46%] md:w-full snap-start rounded-2xl overflow-hidden ${slide.bg} border border-zinc-200/80 dark:border-zinc-800 h-40 sm:h-48 md:h-60 flex items-end p-3.5 sm:p-5 shadow-sm hover:shadow-xl transition-all duration-300`}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover opacity-45 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="relative z-10 w-full text-white">
                <span className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-yellow-400 text-black mb-2 shadow-xs">
                  <Icon className="w-2.5 h-2.5" />
                  {slide.badge}
                </span>
                <h2 className="text-sm sm:text-lg md:text-xl font-black leading-tight line-clamp-1">
                  {slide.title}
                </h2>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-[11px] sm:text-xs font-bold text-zinc-200 flex items-center gap-1.5">
                    <span>{slide.subtitle}</span>
                    <span className="line-through text-zinc-400 text-[10px]">{slide.mrp}</span>
                  </p>
                  <span className="w-6 h-6 rounded-full bg-white/15 group-hover:bg-yellow-400 group-hover:text-black flex items-center justify-center transition-colors shrink-0">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
