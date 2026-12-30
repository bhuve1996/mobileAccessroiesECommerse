"use client";

import Link from "next/link";
import { PROMO_TICKER_ITEMS } from "@/data/mock-data";
import { Sparkles, Headphones, Watch } from "lucide-react";

export function TopPromoBanner() {
  return (
    <div
      aria-label="Store promotional offers"
      className="w-full bg-zinc-950 text-white border-b border-zinc-800 overflow-hidden"
    >
      <div className="animate-marquee py-1.5 items-center">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1}
            className="flex items-center gap-6 px-4 shrink-0 whitespace-nowrap"
          >
            {PROMO_TICKER_ITEMS.map((item, idx) => (
              <Link
                key={`${dup}-${idx}`}
                href={item.href}
                tabIndex={dup === 1 ? -1 : undefined}
                className="inline-flex items-center gap-1.5 text-[11px] font-bold hover:text-yellow-400 transition-colors"
              >
                {item.text.includes("Wireless Audio") ? (
                  <Headphones className="w-3.5 h-3.5 text-yellow-400" />
                ) : item.text.includes("Watch") ? (
                  <Watch className="w-3.5 h-3.5 text-yellow-400" />
                ) : (
                  <Sparkles className="w-3 h-3 text-yellow-400" />
                )}
                <span>{item.text}</span>
                <span className="text-zinc-600 ml-3">•</span>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
