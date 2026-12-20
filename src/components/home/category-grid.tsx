import Link from "next/link";
import Image from "next/image";
import { CATEGORIES } from "@/data/mock-data";
import { ArrowRight } from "lucide-react";

export function CategoryGrid() {
  return (
    <section id="categories-section" className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6">
      <div className="flex items-end justify-between mb-5">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-yellow-600 dark:text-yellow-400">
            Explore Gear
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-black dark:text-white">
            Shop by Category
          </h2>
        </div>
        <Link
          href="/shop"
          className="text-xs font-black text-black dark:text-yellow-400 hover:underline inline-flex items-center gap-1"
        >
          View All <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            href={`/shop?category=${cat.slug}`}
            className="group bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/90 dark:border-zinc-800 hover:border-yellow-400 hover:bg-yellow-400/10 rounded-2xl p-3.5 flex flex-col items-center text-center gap-3 transition-all duration-200"
          >
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-white dark:bg-zinc-900 ring-2 ring-zinc-200 dark:ring-zinc-800 group-hover:ring-yellow-400 shadow-sm transition-all">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 768px) 30vw, 15vw"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="w-full">
              <h3 className="text-xs sm:text-sm font-black text-black dark:text-white leading-snug group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">
                {cat.name}
              </h3>
              <p className="text-[11px] text-zinc-500 mt-0.5">{cat.count}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
