"use client";

import Link from "next/link";
import { Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { ProductCard } from "@/components/product/product-card";
import { useWishlist } from "@/lib/wishlist-store";
import { useStorefrontProducts } from "@/lib/storefront-config";
import { useCartStore } from "@/lib/cart-store";

export default function WishlistPage() {
  const { savedIds, clearWishlist } = useWishlist();
  const allProducts = useStorefrontProducts();
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const savedProducts = savedIds
    .map((id) => allProducts.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handleMoveAllToBag = () => {
    savedProducts.forEach((p) => {
      if (!p.inStock) return;
      addItem({
        productId: p.id,
        title: p.title,
        price: p.price,
        mrp: p.mrp,
        image: p.image,
        selectedModel: p.compatibleModels[0] || "Universal",
      });
    });
    openCart();
  };

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 py-4 space-y-5">
      <Breadcrumbs items={[{ label: "Wishlist" }]} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-black dark:text-white flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500 fill-red-500" />
            Saved Wishlist ({savedProducts.length})
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Your saved cases, screenguards &amp; accessories are stored right here for quick access.
          </p>
        </div>

        {savedProducts.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleMoveAllToBag}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] bg-yellow-400 hover:bg-yellow-300 text-black text-xs font-black transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Add All to Bag
            </button>
            <button
              type="button"
              onClick={clearWishlist}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[4px] border border-zinc-200 dark:border-zinc-800 hover:border-red-400 text-xs font-bold text-zinc-600 dark:text-zinc-300 hover:text-red-500 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear
            </button>
          </div>
        )}
      </div>

      {savedProducts.length === 0 ? (
        <div className="p-10 sm:p-14 text-center rounded-[4px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-3">
          <div className="w-14 h-14 mx-auto rounded-full bg-red-500/10 text-red-500 flex items-center justify-center">
            <Heart className="w-7 h-7" />
          </div>
          <h2 className="text-base font-black text-black dark:text-white">
            Your wishlist is empty
          </h2>
          <p className="text-xs text-zinc-500 max-w-md mx-auto">
            Tap the heart icon on any product card or product page to save your favorite gear for later.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-[4px] bg-yellow-400 hover:bg-yellow-300 text-black text-xs font-black transition-colors"
          >
            Explore Accessories
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
