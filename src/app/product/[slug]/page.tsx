"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ChevronRight,
  Heart,
  Share2,
  MessageCircle,
  ShoppingBag,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Star,
} from "lucide-react";
import { PRODUCTS, Product } from "@/data/mock-data";
import { useCartStore } from "@/lib/cart-store";
import { ProductCard } from "@/components/product/product-card";

function ProductDetailContent() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug || "";
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const product: Product =
    PRODUCTS.find((p) => p.id === slug) || PRODUCTS[PRODUCTS.length - 1];

  const [selectedModel, setSelectedModel] = useState(
    product.compatibleModels[0] || "iPhone 17 Pro"
  );
  const [borderColor, setBorderColor] = useState<"Black" | "Yellow" | "Clear">("Black");
  const galleryImages = [
    product.image,
    "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",
  ];
  const [activeImage, setActiveImage] = useState(galleryImages[0]);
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
      selectedModel,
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
      selectedModel,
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
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 pb-28 md:pb-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-xs text-zinc-500 mb-5 flex-wrap">
        <Link href="/" className="hover:text-black dark:hover:text-white">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/shop" className="hover:text-black dark:hover:text-white">
          Shop
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-black dark:text-white font-semibold truncate max-w-[220px] sm:max-w-md">
          {product.title}
        </span>
      </nav>

      {/* Main Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
        {/* Product Image Gallery with Zoom-on-Hover */}
        <div className="space-y-3">
          <div className="group relative aspect-square rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <Image
              src={activeImage}
              alt={product.title}
              fill
              className="object-cover group-hover:scale-125 transition-transform duration-500 cursor-zoom-in"
              priority
            />
            <span className="absolute top-3 left-3 bg-yellow-400 text-black text-xs font-black px-2.5 py-1 rounded-lg">
              {product.discountPercent}% OFF
            </span>
          </div>
          <div className="flex gap-2.5">
            {galleryImages.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImage(img)}
                className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                  activeImage === img
                    ? "border-yellow-400 scale-105"
                    : "border-zinc-200 dark:border-zinc-800 opacity-70 hover:opacity-100"
                }`}
              >
                <Image src={img} alt={`View ${idx + 1}`} fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Buy Box */}
        <div className="space-y-4">
          <h1 className="text-xl sm:text-2xl font-black text-black dark:text-white leading-snug">
            {product.title}
          </h1>

          {/* Pricing */}
          <div className="space-y-1">
            <div className="flex items-baseline gap-3 flex-wrap">
              <span className="text-2xl sm:text-3xl font-black text-black dark:text-white">
                ₹{product.price}.00
              </span>
              <span className="text-base text-zinc-400 line-through">
                ₹{product.mrp}.00
              </span>
              <span className="px-2 py-0.5 rounded bg-yellow-400 text-black text-xs font-black">
                {product.discountPercent}% OFF
              </span>
            </div>
            <p className="text-xs text-zinc-500 font-medium">
              Inclusive of applicable taxes
            </p>
          </div>

          {/* Stock & Urgency */}
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1">
            <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              In Stock · Ready to dispatch
            </p>
            <p className="text-xs font-bold text-amber-600 dark:text-yellow-400 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" />
              Hurry! Only {product.stockQty || 10} pieces left. Limited stock available — order soon.
            </p>
          </div>

          {/* Model Selector */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300">
              Multiple Models. Please Select your Preferred Model Before Purchase.
            </label>
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-sm font-bold text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
            >
              {product.compatibleModels.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          {/* Border Color Swatches */}
          <div className="space-y-1.5">
            <span className="block text-xs font-bold text-zinc-700 dark:text-zinc-300">
              Border Color: <span className="text-black dark:text-yellow-400">{borderColor}</span>
            </span>
            <div className="flex items-center gap-2.5">
              {(["Black", "Yellow", "Clear"] as const).map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setBorderColor(color)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-black border transition-all ${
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

          {/* Add to Cart & Buy Now (Yellow & Black Theme with cut-off price) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button
              onClick={handleAddToCart}
              className="py-3.5 px-5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-black font-black text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart
            </button>
            <button
              onClick={handleBuyNow}
              className="py-3.5 px-5 rounded-xl bg-black dark:bg-white text-yellow-400 dark:text-black hover:opacity-90 font-black text-sm flex items-center justify-center gap-2 transition-opacity shadow-sm"
            >
              <Zap className="w-4 h-4" />
              <span>Buy Now</span>
              <span className="text-xs opacity-80">
                ₹{product.price}{" "}
                <span className="line-through text-[10px]">₹{product.mrp}</span>
              </span>
            </button>
          </div>

          {/* WhatsApp Enquiry + Wishlist + Social Share */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href={`https://wa.me/919876543210?text=${encodeURIComponent(
                `Hi SastaCover, I have an enquiry about ${product.title} (${selectedModel})`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[180px] py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp for Enquiry
            </a>
            <button
              onClick={() => setWishlisted(!wishlisted)}
              className="py-2.5 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 text-xs font-bold flex items-center gap-1.5"
            >
              <Heart
                className={`w-4 h-4 ${wishlisted ? "fill-red-500 text-red-500" : ""}`}
              />
              Wishlist
            </button>
            <button
              onClick={handleShare}
              className="py-2.5 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 text-xs font-bold flex items-center gap-1.5"
            >
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>
        </div>
      </div>

      {/* Product Tabs */}
      <div className="mt-10 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden bg-white dark:bg-zinc-950">
        <div className="flex border-b border-zinc-200 dark:border-zinc-800 overflow-x-auto">
          <button
            onClick={() => setActiveTab("description")}
            className={`px-5 py-3.5 text-xs sm:text-sm font-black whitespace-nowrap border-b-2 transition-colors ${
              activeTab === "description"
                ? "border-yellow-400 text-black dark:text-yellow-400"
                : "border-transparent text-zinc-500"
            }`}
          >
            Description
          </button>
          <button
            onClick={() => setActiveTab("additional")}
            className={`px-5 py-3.5 text-xs sm:text-sm font-black whitespace-nowrap border-b-2 transition-colors ${
              activeTab === "additional"
                ? "border-yellow-400 text-black dark:text-yellow-400"
                : "border-transparent text-zinc-500"
            }`}
          >
            Additional Information
          </button>
          <button
            onClick={() => setActiveTab("reviews")}
            className={`px-5 py-3.5 text-xs sm:text-sm font-black whitespace-nowrap border-b-2 transition-colors ${
              activeTab === "reviews"
                ? "border-yellow-400 text-black dark:text-yellow-400"
                : "border-transparent text-zinc-500"
            }`}
          >
            Reviews ({product.reviewsCount})
          </button>
        </div>

        <div className="p-5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 space-y-3">
          {activeTab === "description" && (
            <>
              <p className="font-bold text-black dark:text-white">
                Short Description: {product.features[0]}
              </p>
              <p className="leading-relaxed">
                Engineered for everyday drop protection without adding bulk. Features
                raised camera and screen bezels, tactile buttons, and anti-yellowing
                clarity with strong MagSafe compatibility.
              </p>
              <ul className="list-disc pl-5 space-y-1">
                {product.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </>
          )}

          {activeTab === "additional" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900">
                <span className="font-bold block text-black dark:text-white">Weight</span>
                32 grams (Ultra-slim profile)
              </div>
              <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900">
                <span className="font-bold block text-black dark:text-white">Dimensions</span>
                15.2 × 7.6 × 1.1 cm
              </div>
              <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 sm:col-span-2">
                <span className="font-bold block text-black dark:text-white">
                  Compatibility
                </span>
                {product.compatibleModels.join(", ")}
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span>
                {product.rating} out of 5 based on {product.reviewsCount} verified
                purchases.
              </span>
            </div>
          )}
        </div>
      </div>

      {/* You May Also Like */}
      <section className="mt-10">
        <h2 className="text-lg font-black text-black dark:text-white mb-4">
          You May Also Like
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Recently Viewed Products */}
      {recentlyViewed.length > 0 && (
        <section className="mt-10">
          <h2 className="text-lg font-black text-black dark:text-white mb-4">
            Recently Viewed Products
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {recentlyViewed.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Sticky Mobile Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-[#0a0a0a] border-t border-zinc-200 dark:border-zinc-800 px-3 py-2.5 flex items-center gap-2 shadow-2xl">
        <div className="shrink-0 pr-1">
          <p className="text-sm font-black text-black dark:text-white leading-none">
            ₹{product.price}
          </p>
          <p className="text-[10px] text-zinc-400 line-through">₹{product.mrp}</p>
        </div>
        <button
          onClick={() => setWishlisted(!wishlisted)}
          aria-label="Wishlist"
          className="w-10 h-10 rounded-xl border border-zinc-200 dark:border-zinc-800 flex items-center justify-center shrink-0"
        >
          <Heart className={`w-4 h-4 ${wishlisted ? "fill-red-500 text-red-500" : ""}`} />
        </button>
        <button
          onClick={handleAddToCart}
          className="flex-1 py-2.5 rounded-xl bg-yellow-400 text-black font-black text-xs"
        >
          Add to Cart
        </button>
        <button
          onClick={handleBuyNow}
          className="flex-1 py-2.5 rounded-xl bg-black dark:bg-white text-yellow-400 dark:text-black font-black text-xs"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm">Loading product...</div>}>
      <ProductDetailContent />
    </Suspense>
  );
}
