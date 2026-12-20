import Link from "next/link";
import { Palette, Sparkles, ArrowRight, Smartphone } from "lucide-react";

export function CustomCoversBanner() {
  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* 3-and-2 Promo Banner Carousel */}
      <div className="flex md:grid md:grid-cols-3 gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory pb-1 scrollbar-none">
        <Link
          href="/shop?category=cases-covers"
          className="group shrink-0 w-[78%] md:w-full snap-start rounded-2xl p-5 bg-yellow-400 text-black flex flex-col justify-between min-h-[140px] shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all"
        >
          <span className="text-[10px] font-black uppercase tracking-wider bg-black text-yellow-400 px-2.5 py-1 rounded-full w-fit">
            Buy 2 Get Extra 10% Off
          </span>
          <div className="flex items-end justify-between gap-2">
            <div>
              <h3 className="text-lg font-black leading-tight">Anti-Yellowing Cases</h3>
              <p className="text-xs font-bold opacity-80 mt-0.5">Starting ₹180</p>
            </div>
            <span className="w-8 h-8 rounded-full bg-black text-yellow-400 flex items-center justify-center group-hover:translate-x-1 transition-transform shrink-0">
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>

        <Link
          href="/shop?category=tempered-glass"
          className="group shrink-0 w-[78%] md:w-full snap-start rounded-2xl p-5 bg-black text-white border border-zinc-800 flex flex-col justify-between min-h-[140px] shadow-xs hover:shadow-lg hover:border-yellow-400 hover:-translate-y-0.5 transition-all"
        >
          <span className="text-[10px] font-black uppercase tracking-wider bg-yellow-400 text-black px-2.5 py-1 rounded-full w-fit">
            9H Edge-to-Edge
          </span>
          <div className="flex items-end justify-between gap-2">
            <div>
              <h3 className="text-lg font-black leading-tight">Privacy &amp; Matte Glass</h3>
              <p className="text-xs text-zinc-400 mt-0.5">Zero Bubble Kit Included</p>
            </div>
            <span className="w-8 h-8 rounded-full bg-zinc-800 group-hover:bg-yellow-400 group-hover:text-black flex items-center justify-center transition-colors shrink-0">
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>

        <Link
          href="/design-your-case"
          className="group shrink-0 w-[78%] md:w-full snap-start rounded-2xl p-5 bg-zinc-100 dark:bg-zinc-900 text-black dark:text-white border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between min-h-[140px] shadow-xs hover:shadow-lg hover:border-yellow-400 hover:-translate-y-0.5 transition-all"
        >
          <span className="text-[10px] font-black uppercase tracking-wider bg-black dark:bg-white text-white dark:text-black px-2.5 py-1 rounded-full w-fit">
            Custom Studio
          </span>
          <div className="flex items-end justify-between gap-2">
            <div>
              <h3 className="text-lg font-black leading-tight">Customised Covers</h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">Upload Photo &amp; Text</p>
            </div>
            <span className="w-8 h-8 rounded-full bg-black dark:bg-yellow-400 text-white dark:text-black flex items-center justify-center group-hover:translate-x-1 transition-transform shrink-0">
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>
      </div>

      {/* 2-Column Editorial Feature: Customized Covers Studio + Best of Apple */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-black via-zinc-900 to-black text-white border border-zinc-800 flex flex-col justify-between gap-5 shadow-md">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-400 text-black text-[11px] font-black mb-3">
              <Palette className="w-3.5 h-3.5" />
              CUSTOMISED COVERS
            </div>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
              Design Your Own Phone Case
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 mt-2 max-w-md leading-relaxed">
              Upload your favorite photo, add custom text, choose your phone model, and preview it live before ordering.
            </p>
          </div>
          <Link
            href="/design-your-case"
            className="w-fit inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-black font-black text-xs sm:text-sm transition-colors shadow-sm"
          >
            <Sparkles className="w-4 h-4" />
            Start Designing — ₹299
          </Link>
        </div>

        <div className="rounded-3xl p-6 sm:p-8 bg-yellow-400 text-black flex flex-col justify-between gap-5 shadow-md">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black text-yellow-400 text-[11px] font-black mb-3">
              <Smartphone className="w-3.5 h-3.5" />
              MOBILE CITY SPECIAL
            </div>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
              Discover the Best of Apple
            </h3>
            <p className="text-xs sm:text-sm text-zinc-900 font-semibold mt-2 max-w-md leading-relaxed">
              MagSafe cases, camera lens protectors &amp; 9H tempered glass for iPhone 17, 16 &amp; 15 series.
            </p>
          </div>
          <Link
            href="/shop?brand=Apple"
            className="w-fit inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-black hover:bg-zinc-800 text-yellow-400 font-black text-xs sm:text-sm transition-colors shadow-sm"
          >
            Explore Apple Gear
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
