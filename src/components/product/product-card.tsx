"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Star, Heart } from "lucide-react";
import { Product } from "@/data/mock-data";
import { useCartStore } from "@/lib/cart-store";
import { useState } from "react";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      title: product.title,
      price: product.price,
      mrp: product.mrp,
      image: product.image,
      selectedModel: product.compatibleModels[0] || "Universal",
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
    openCart();
  };

  return (
    <Link
      href={`/product/${product.id}`}
      className="group flex flex-col bg-white dark:bg-zinc-950 border border-zinc-200/90 dark:border-zinc-800 rounded-2xl overflow-hidden hover:border-yellow-400 dark:hover:border-yellow-400 transition-all duration-300 shadow-xs hover:shadow-xl hover:-translate-y-0.5"
    >
      {/* Image */}
      <div className="relative aspect-square bg-zinc-100 dark:bg-zinc-900 overflow-hidden">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 50vw, 20vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.discountPercent > 0 && (
          <span className="absolute top-2.5 left-2.5 bg-yellow-400 text-black text-[10px] font-black px-2 py-0.5 rounded-full shadow-xs">
            {product.discountPercent}% OFF
          </span>
        )}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setWishlisted(!wishlisted);
          }}
          aria-label="Wishlist"
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 dark:bg-black/70 backdrop-blur-xs flex items-center justify-center text-zinc-700 dark:text-zinc-200 hover:text-red-500 transition-colors shadow-xs"
        >
          <Heart className={`w-4 h-4 ${wishlisted ? "fill-red-500 text-red-500" : ""}`} />
        </button>
      </div>

      {/* Details */}
      <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between gap-2.5">
        <div>
          <div className="flex items-center justify-between gap-1 text-[11px] font-bold text-zinc-500 mb-1">
            <span className="inline-flex items-center gap-1">
              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              <span className="text-zinc-800 dark:text-zinc-200">{product.rating}</span>
              <span>({product.reviewsCount})</span>
            </span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 truncate max-w-[90px]">
              {product.brand}
            </span>
          </div>
          <h3 className="text-xs sm:text-sm font-bold text-black dark:text-white line-clamp-2 leading-snug group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">
            {product.title}
          </h3>
        </div>

        <div className="pt-1">
          <div className="flex items-baseline gap-2 flex-wrap mb-2.5">
            <span className="text-sm sm:text-base font-black text-black dark:text-white">
              ₹{product.price}.00
            </span>
            <span className="text-xs text-zinc-400 line-through">
              ₹{product.mrp}.00
            </span>
          </div>

          <button
            onClick={handleAdd}
            disabled={!product.inStock}
            className="w-full py-2.5 px-3 rounded-xl bg-black dark:bg-yellow-400 text-white dark:text-black hover:bg-yellow-400 hover:text-black dark:hover:bg-yellow-300 font-black text-xs flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            {!product.inStock ? "Out of Stock" : added ? "Added ✓" : "Add to Cart"}
          </button>
        </div>
      </div>
    </Link>
  );
}
