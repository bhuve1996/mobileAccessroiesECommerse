"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Star, Heart, Check } from "lucide-react";
import { Product } from "@/data/mock-data";
import { useCartStore } from "@/lib/cart-store";
import { useWishlist } from "@/lib/wishlist-store";
import { useState } from "react";

const TAG_STYLES: Record<string, string> = {
  Sale: "bg-red-600 text-white",
  New: "bg-emerald-500 text-white",
  Latest: "bg-yellow-400 text-black",
  Trending: "bg-black/90 text-yellow-400 border border-yellow-400/50",
  Bestseller: "bg-yellow-400 text-black",
};

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const { isSaved, toggleWishlist } = useWishlist();
  const wishlisted = isSaved(product.id);
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock) return;
    addItem({
      productId: product.id,
      title: product.title,
      price: product.price,
      mrp: product.mrp,
      image: product.image,
      selectedModel: product.compatibleModels[0] || "Universal",
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
    openCart();
  };

  const badgeLabel = product.tag || (product.discountPercent >= 60 ? "Sale" : "Latest");
  const badgeClass = TAG_STYLES[badgeLabel] || "bg-yellow-400 text-black";

  return (
    <article className="group flex flex-col bg-white dark:bg-zinc-950 border border-zinc-200/90 dark:border-zinc-800 rounded-[4px] overflow-hidden hover:border-yellow-400 dark:hover:border-yellow-400 transition-all duration-200 shadow-xs hover:shadow-md">
      {/* Image with Contextual Tag (Top-Left), Wishlist (Top-Right), Compact Add to Cart Overlay (Bottom-Right) */}
      <div className="relative aspect-[4/4] bg-zinc-100 dark:bg-zinc-900 overflow-hidden">
        <Link href={`/product/${product.id}`} className="block w-full h-full">
          <Image
            src={product.image}
            alt={product.title}
            fill
            unoptimized={product.image.startsWith("http")}
            sizes="(max-width: 768px) 50vw, 20vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        <span
          className={`pointer-events-none absolute top-0.5 left-0.5 text-[8.5px] font-black uppercase tracking-wider px-1 py-[1px] rounded-[4px] shadow-xs ${badgeClass}`}
        >
          {badgeLabel}
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-pressed={wishlisted}
          aria-label={wishlisted ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
          className="absolute top-1 right-1 w-6 h-6 rounded-[4px] bg-white/90 dark:bg-black/75 backdrop-blur-xs flex items-center justify-center text-zinc-700 dark:text-zinc-200 hover:text-red-500 transition-colors"
        >
          <Heart className={`w-3 h-3 ${wishlisted ? "fill-red-500 text-red-500" : ""}`} aria-hidden="true" />
        </button>

        {/* Compact Add to Cart overlay placed tightly on bottom-right of product image */}
        <button
          type="button"
          onClick={handleAdd}
          disabled={!product.inStock}
          aria-label={`Add ${product.title} to cart`}
          className={`absolute bottom-1 right-1 h-[22px] px-1.5 rounded-[4px] font-black text-[9px] flex items-center gap-0.5 shadow-md transition-all active:scale-95 disabled:opacity-50 ${
            added
              ? "bg-emerald-500 text-white"
              : "bg-yellow-400 hover:bg-yellow-300 text-black"
          }`}
        >
          {added ? (
            <>
              <Check className="w-2.5 h-2.5" aria-hidden="true" />
              <span>Added</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-2.5 h-2.5" aria-hidden="true" />
              <span>{product.inStock ? "Add" : "Out"}</span>
            </>
          )}
        </button>
      </div>

      {/* Compact Details */}
      <div className="p-2.5 sm:p-3 flex flex-col flex-1 justify-between gap-1.5">
        <div>
          <div className="flex items-center justify-between gap-1 text-[10px] font-bold text-zinc-600 dark:text-zinc-400 mb-0.5">
            <span className="inline-flex items-center gap-0.5">
              <Star className="w-2.5 h-2.5 fill-yellow-400 text-yellow-400" aria-hidden="true" />
              <span className="text-zinc-800 dark:text-zinc-200">{product.rating}</span>
              <span>({product.reviewsCount})</span>
            </span>
            <span className="text-[9px] px-1.5 py-0.5 rounded-[4px] bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 truncate max-w-[72px]">
              {product.brand}
            </span>
          </div>
          <Link href={`/product/${product.id}`} className="block">
            <h3 className="text-xs font-bold text-black dark:text-white line-clamp-2 leading-snug group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">
              {product.title}
            </h3>
          </Link>
        </div>

        {/* Pricing + Discount % Below Image */}
        <div className="flex items-baseline gap-1.5 flex-wrap pt-0.5">
          <span className="text-sm font-black text-black dark:text-white">
            ₹{product.price}
          </span>
          <span className="text-[11px] text-zinc-500 dark:text-zinc-400 line-through">
            ₹{product.mrp}
          </span>
          {product.discountPercent > 0 && (
            <span className="text-[10px] font-black text-emerald-700 dark:text-emerald-400">
              {product.discountPercent}% OFF
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
