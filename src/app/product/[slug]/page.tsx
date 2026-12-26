"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Heart,
  Share2,
  MessageCircle,
  ShoppingBag,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Star,
  BadgeCheck,
} from "lucide-react";
import { PRODUCTS, CUSTOMER_REVIEWS, Product } from "@/data/mock-data";
import { useCartStore } from "@/lib/cart-store";
import { ProductCard } from "@/components/product/product-card";
import { Breadcrumbs } from "@/components/common/breadcrumbs";

function ProductDetailContent() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug || "";
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const product: Product =
    PRODUCTS.find((p) => p.id === slug) || PRODUCTS[0];

  const [selectedModel, setSelectedModel] = useState(
    product.compatibleModels[0] || "iPhone 17 Pro"
  );
  const [borderColor, setBorderColor] = useState<"Black" | "Yellow" | "Clear">("Black");
  const galleryImages = [
    product.image,
    "/images/products/custom-cases.jpg",
    "/images/products/car-mount.jpg",
  ];
  const [activeImage, setActiveImage] = useState(galleryImages[0]);
  const [imageScale, setImageScale] = useState(1);
  const swipeStartX = useRef<number | null>(null);
  const pdpPinchRef = useRef<{ dist: number; origScale: number } | null>(null);
  const [activeTab, setActiveTab] = useState<"description" | "additional" | "reviews">(
    "description"
  );
  const [wishlisted, setWishlisted] = useState(false);
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);

  useEffect(() => {
    try {
      const stored: string[] = JSON.parse(
        localStorage.getItem("sastacover_recent") || "[]"
      );
      const updated = [product.id, ...stored.filter((id) => id !== product.id)].slice(
        0,
        5
      );
      localStorage.setItem("sastacover_recent", JSON.stringify(updated));
      setRecentlyViewed(
        updated
          .filter((id) => id !== product.id)
          .map((id) => PRODUCTS.find((p) => p.id === id))
          .filter(Boolean) as Product[]
      );
    } catch {
      // ignore storage errors
    }
  }, [product.id]);

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      title: product.title,
      price: product.price,
      mrp: product.mrp,
      image: product.image,
      selectedModel: `${selectedModel} (${borderColor})`,
    });
    openCart();
  };

  const handleBuyNow = () => {
    addItem({
      productId: product.id,
      title: product.title,
      price: product.price,
      mrp: product.mrp,
      image: product.image,
      selectedModel: `${selectedModel} (${borderColor})`,
    });
    router.push("/checkout");
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: product.title,
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
      alert("Product link copied!");
    }
  };

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 pb-24 md:pb-8">
      <Breadcrumbs items={[{ label: "Shop", href: "/shop" }, { label: product.title }]} />

      {/* Main Compact Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-8">
        {/* Image Gallery (Swipe + Pinch-to-Zoom + Tap Zoom) */}
        <div className="md:col-span-5 space-y-2.5">
          <div
            className="group relative aspect-square rounded-[4px] overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 touch-none select-none"
            onTouchStart={(e) => {
              if (e.touches.length === 2) {
                const dist = Math.hypot(
                  e.touches[1].clientX - e.touches[0].clientX,
                  e.touches[1].clientY - e.touches[0].clientY
                );
                pdpPinchRef.current = { dist, origScale: imageScale };
                swipeStartX.current = null;
              } else if (e.touches.length === 1) {
                swipeStartX.current = e.touches[0].clientX;
              }
            }}
            onTouchMove={(e) => {
              if (e.touches.length === 2 && pdpPinchRef.current) {
                const dist = Math.hypot(
                  e.touches[1].clientX - e.touches[0].clientX,
                  e.touches[1].clientY - e.touches[0].clientY
                );
                const next = Math.max(
                  1,
                  Math.min(2.5, Number((pdpPinchRef.current.origScale * (dist / (pdpPinchRef.current.dist || 1))).toFixed(2)))
                );
                setImageScale(next);
              }
            }}
            onTouchEnd={(e) => {
              if (e.touches.length < 2) pdpPinchRef.current = null;
              if (swipeStartX.current !== null && e.changedTouches.length === 1 && imageScale === 1) {
                const dx = e.changedTouches[0].clientX - swipeStartX.current;
                if (Math.abs(dx) > 40) {
                  const currIdx = galleryImages.indexOf(activeImage);
                  const nextIdx =
                    dx < 0
                      ? (currIdx + 1) % galleryImages.length
                      : (currIdx - 1 + galleryImages.length) % galleryImages.length;
                  setActiveImage(galleryImages[nextIdx]);
                }
              }
              swipeStartX.current = null;
            }}
            onDoubleClick={() => setImageScale((s) => (s > 1 ? 1 : 1.75))}
          >
            <Image
              src={activeImage}
              alt={product.title}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover group-hover:scale-125 transition-transform duration-300 cursor-zoom-in"
              style={imageScale > 1 ? { transform: `scale(${imageScale})` } : undefined}
              priority
            />
            {product.tag && (
              <span className="absolute top-2.5 left-2.5 bg-yellow-400 text-black text-[10px] font-black uppercase px-2 py-0.5 rounded-[4px]">
                {product.tag}
              </span>
            )}
            <span className="md:hidden absolute bottom-2 right-2 px-2 py-0.5 rounded-[4px] bg-black/70 text-[9px] font-bold text-white">
              {imageScale > 1 ? `${Math.round(imageScale * 100)}% (Double-tap reset)` : "Swipe or Pinch to Zoom"}
            </span>
          </div>
          <div className="flex gap-2">
            {galleryImages.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setActiveImage(img);
                  setImageScale(1);
                }}
                className={`relative w-14 h-14 rounded-[4px] overflow-hidden border-2 transition-all ${
                  activeImage === img
                    ? "border-yellow-400"
                    : "border-zinc-200 dark:border-zinc-800 opacity-70 hover:opacity-100"
                }`}
              >
                <Image src={img} alt={`View ${idx + 1}`} fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Compact Buy Box */}
        <div className="md:col-span-7 space-y-3">
          <h1 className="text-lg sm:text-2xl font-black text-black dark:text-white leading-snug">
            {product.title}
          </h1>

          {/* Pricing + Discount */}
          <div className="flex items-baseline gap-2.5 flex-wrap">
            <span className="text-2xl font-black text-black dark:text-white">
              ₹{product.price}.00
            </span>
            <span className="text-sm text-zinc-400 line-through">
              ₹{product.mrp}.00
            </span>
            <span className="px-2 py-0.5 rounded-[4px] bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-black">
              {product.discountPercent}% OFF
            </span>
            <span className="text-[11px] text-zinc-500">· Inclusive of all taxes</span>
          </div>

          {/* Compact Stock & Urgency */}
          <div className="px-3 py-2 rounded-[4px] bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              In Stock · Ready to dispatch
            </span>
            <span className="text-[11px] font-bold text-amber-600 dark:text-yellow-400 flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" />
              Only {product.stockQty || 10} left
            </span>
          </div>

          {/* Model + Border Color in compact 2-col row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-zinc-500">
                Select Phone Model
              </label>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-xs font-bold text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
              >
                {product.compatibleModels.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <span className="block text-[11px] font-bold text-zinc-500">
                Border Color: <strong className="text-black dark:text-yellow-400">{borderColor}</strong>
              </span>
              <div className="flex items-center gap-1.5">
                {(["Black", "Yellow", "Clear"] as const).map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setBorderColor(color)}
                    className={`flex-1 py-2 rounded-[4px] text-xs font-black border transition-colors ${
                      borderColor === color
                        ? "border-yellow-400 bg-yellow-400 text-black"
                        : "border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Add to Cart & Buy Now */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={handleAddToCart}
              className="py-2.5 px-4 rounded-[4px] bg-yellow-400 hover:bg-yellow-300 text-black font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart
            </button>
            <button
              onClick={handleBuyNow}
              className="py-2.5 px-4 rounded-[4px] bg-black dark:bg-white text-yellow-400 dark:text-black hover:opacity-90 font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-opacity"
            >
              <Zap className="w-4 h-4" />
              <span>Buy Now · ₹{product.price}</span>
            </button>
          </div>

          {/* Redesigned WhatsApp Chat CTA + Wishlist + Share */}
          <div className="flex items-center gap-2 flex-wrap">
            <a
              href={`https://wa.me/919876543210?text=${encodeURIComponent(
                `Hi SastaCover, I want to enquire about ${product.title} for ${selectedModel} (${borderColor} border)`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[200px] px-3.5 py-2.5 rounded-[4px] bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-between gap-2 transition-colors shadow-xs"
            >
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
                </span>
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span className="text-xs font-black">Ask on WhatsApp · Instant Reply</span>
              </div>
              <span className="text-[10px] font-bold bg-black/25 px-2 py-0.5 rounded-[4px]">
                Chat
              </span>
            </a>

            <button
              onClick={() => setWishlisted(!wishlisted)}
              className="py-2.5 px-3 rounded-[4px] border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 text-xs font-bold flex items-center gap-1"
            >
              <Heart className={`w-3.5 h-3.5 ${wishlisted ? "fill-red-500 text-red-500" : ""}`} />
              Save
            </button>
            <button
              onClick={handleShare}
              className="py-2.5 px-3 rounded-[4px] border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 text-xs font-bold flex items-center gap-1"
            >
              <Share2 className="w-3.5 h-3.5" />
              Share
            </button>
          </div>

          {/* Compact Product Tabs */}
          <div className="border border-zinc-200 dark:border-zinc-800 rounded-[4px] overflow-hidden bg-white dark:bg-zinc-950">
            <div className="flex border-b border-zinc-200 dark:border-zinc-800">
              {(
                [
                  { id: "description", label: "Description" },
                  { id: "additional", label: "Specs & Fit" },
                  { id: "reviews", label: `Reviews (${product.reviewsCount})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2.5 text-xs font-black border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? "border-yellow-400 text-black dark:text-yellow-400"
                      : "border-transparent text-zinc-500"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-3.5 text-xs text-zinc-700 dark:text-zinc-300 space-y-2">
              {activeTab === "description" && (
                <ul className="list-disc pl-4 space-y-1">
                  {product.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              )}
              {activeTab === "additional" && (
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="p-2 rounded-[4px] bg-zinc-50 dark:bg-zinc-900">
                    <strong>Weight:</strong> 32g Ultra-slim
                  </div>
                  <div className="p-2 rounded-[4px] bg-zinc-50 dark:bg-zinc-900">
                    <strong>Dimensions:</strong> 15.2 × 7.6 × 1.1 cm
                  </div>
                  <div className="p-2 rounded-[4px] bg-zinc-50 dark:bg-zinc-900 col-span-2">
                    <strong>Compatible Models:</strong> {product.compatibleModels.join(", ")}
                  </div>
                </div>
              )}
              {activeTab === "reviews" && (
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-bold">
                    {product.rating} / 5 based on {product.reviewsCount} verified purchases.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Compact Reviews Strip */}
      <section className="mt-6">
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-sm sm:text-base font-black text-black dark:text-white">
            Verified Customer Reviews
          </h2>
          <span className="text-xs font-bold text-yellow-500">★ {product.rating} / 5</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {CUSTOMER_REVIEWS.slice(0, 3).map((rev) => (
            <div
              key={rev.id}
              className="p-3 rounded-[4px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <BadgeCheck className="w-3.5 h-3.5 text-emerald-500" />
              </div>
              <p className="text-[11px] text-zinc-700 dark:text-zinc-300 line-clamp-2">
                &ldquo;{rev.text}&rdquo;
              </p>
              <p className="text-[10px] font-bold text-zinc-500">
                {rev.name} · {rev.city}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products */}
      <section className="mt-6">
        <h2 className="text-sm sm:text-base font-black text-black dark:text-white mb-2.5">
          You May Also Like
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Recently Viewed Products */}
      {recentlyViewed.length > 0 && (
        <section className="mt-6">
          <h2 className="text-sm sm:text-base font-black text-black dark:text-white mb-2.5">
            Recently Viewed
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
            {recentlyViewed.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Sticky Mobile Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-[#0a0a0a] border-t border-zinc-200 dark:border-zinc-800 px-3 py-2 flex items-center gap-2 shadow-2xl">
        <div className="shrink-0 pr-1">
          <p className="text-sm font-black text-black dark:text-white leading-none">
            ₹{product.price}
          </p>
          <p className="text-[10px] text-zinc-400 line-through">₹{product.mrp}</p>
        </div>
        <button
          onClick={() => setWishlisted(!wishlisted)}
          aria-label="Wishlist"
          className="w-9 h-9 rounded-[4px] border border-zinc-200 dark:border-zinc-800 flex items-center justify-center shrink-0"
        >
          <Heart className={`w-4 h-4 ${wishlisted ? "fill-red-500 text-red-500" : ""}`} />
        </button>
        <button
          onClick={handleAddToCart}
          className="flex-1 py-2 rounded-[4px] bg-yellow-400 text-black font-black text-xs"
        >
          Add to Cart
        </button>
        <button
          onClick={handleBuyNow}
          className="flex-1 py-2 rounded-[4px] bg-black dark:bg-white text-yellow-400 dark:text-black font-black text-xs"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs">Loading product...</div>}>
      <ProductDetailContent />
    </Suspense>
  );
}
