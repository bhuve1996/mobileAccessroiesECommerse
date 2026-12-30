import Link from "next/link";
import { ArrowRight, Headphones, Watch, Zap } from "lucide-react";

const PROMO_TILES = [
  {
    id: "audio-deals",
    kicker: "Audio Deals · Flash Offer",
    title: "Wireless Audio Deals – Up to 40% OFF",
    href: "/shop?category=wireless-audio",
    icon: Headphones,
    variant: "dark" as const,
  },
  {
    id: "watch-gear",
    kicker: "Smartwatch Gear · Limited",
    title: "Watch Accessories – Up to 50% OFF",
    href: "/shop?category=watch-accessories",
    icon: Watch,
    variant: "yellow" as const,
  },
  {
    id: "charging-gear",
    kicker: "Power & Protection · Best Value",
    title: "MagSafe & GaN Gear – Up to 60% OFF",
    href: "/shop?category=fast-chargers",
    icon: Zap,
    variant: "dark" as const,
  },
];

export function PromoTiles() {
  return (
    <section className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 py-3 sm:py-4">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
        {PROMO_TILES.map((tile, idx) => {
          const Icon = tile.icon;
          const isYellow = tile.variant === "yellow";
          return (
            <Link
              key={tile.id}
              href={tile.href}
              className={`group flex items-center justify-between gap-2.5 p-3 rounded-[4px] border transition-colors active:scale-[0.99] ${
                idx === 2 ? "col-span-2 lg:col-span-1" : ""
              } ${
                isYellow
                  ? "bg-yellow-400 border-yellow-400 hover:bg-yellow-300 text-black"
                  : "bg-zinc-900 border-zinc-800 hover:border-yellow-400 text-white"
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-9 h-9 rounded-[4px] flex items-center justify-center shrink-0 ${
                    isYellow ? "bg-black text-yellow-400" : "bg-yellow-400 text-black"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span
                    className={`text-[9px] font-black uppercase tracking-wider block truncate ${
                      isYellow ? "text-black/80" : "text-yellow-400"
                    }`}
                  >
                    {tile.kicker}
                  </span>
                  <p className="text-[11px] sm:text-xs font-black leading-snug line-clamp-2 sm:truncate">
                    {tile.title}
                  </p>
                </div>
              </div>
              <ArrowRight
                className={`w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform ${
                  isYellow ? "text-black" : "text-yellow-400"
                }`}
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
