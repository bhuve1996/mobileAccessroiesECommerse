import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, ShieldCheck } from "lucide-react";

export function HomepageBanner() {
  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-2 pb-4">
      <div className="relative overflow-hidden rounded-3xl bg-black text-white border border-zinc-800 shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-6 p-6 sm:p-8 lg:p-10">
          {/* Left Copy */}
          <div className="md:col-span-7 space-y-4 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-400 text-black text-[11px] font-black uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              SastaCover · Flat 56% OFF Sale
            </span>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.1]">
              Style &amp; Armour for Your Phone,{" "}
              <span className="text-yellow-400">Starting ₹180</span>
            </h1>

            <p className="text-xs sm:text-sm text-zinc-300 max-w-xl leading-relaxed">
              MagSafe Anti-Yellowing cases, 9H Edge-to-Edge screenguards, and custom photo covers for iPhone 17, Samsung S25, OnePlus &amp; more.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/shop?category=cases-covers"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-black font-black text-xs sm:text-sm transition-colors"
              >
                Shop Covers
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/design-your-case"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-black text-xs sm:text-sm transition-colors"
              >
                <Sparkles className="w-4 h-4 text-yellow-400" />
                Design Your Case
              </Link>
            </div>
          </div>

          {/* Right Visual */}
          <div className="md:col-span-5 relative h-48 sm:h-60 md:h-72 rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900">
            <Image
              src="https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=900&auto=format&fit=crop&q=80"
              alt="SastaCover MagSafe Cases"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-xl bg-black/80 backdrop-blur-xs border border-zinc-700 flex items-center justify-between text-xs">
              <span className="font-bold text-white">iPhone 17 Pro MagSafe</span>
              <span className="font-black text-yellow-400">₹180</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
