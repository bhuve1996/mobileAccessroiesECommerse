"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  ShoppingBag,
  Smartphone,
  Heart,
  Menu,
  X,
  Shield,
  Maximize2,
  Palette,
  Package,
  ChevronRight,
  User,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { useCartStore } from "@/lib/cart-store";
import { BRANDS, PRODUCTS } from "@/data/mock-data";
import { Suspense, useEffect, useState, useMemo, useRef } from "react";

function DesktopCategoryBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const brand = searchParams.get("brand");

  const isCases = pathname === "/shop" && category === "cases-covers";
  const isGlass = pathname === "/shop" && category === "tempered-glass";
  const isMagsafe = pathname === "/shop" && category === "magsafe";
  const isDesign = pathname === "/design-your-case";
  const isApple = pathname === "/shop" && brand === "Apple";

  const pillClass = (active: boolean) =>
    active
      ? "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-yellow-400 text-black text-xs font-black transition-colors"
      : "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-zinc-200 hover:bg-zinc-800 hover:text-yellow-400 transition-colors";

  return (
    <nav className="flex items-center gap-1.5">
      <Link href="/shop?category=cases-covers" className={pillClass(isCases)}>
        <Shield className={`w-3.5 h-3.5 ${isCases ? "text-black" : "text-yellow-400"}`} />
        Covers &amp; Cases
      </Link>
      <Link href="/shop?category=tempered-glass" className={pillClass(isGlass)}>
        <Maximize2 className={`w-3.5 h-3.5 ${isGlass ? "text-black" : "text-yellow-400"}`} />
        Screenguards &amp; Glass
      </Link>
      <Link href="/shop?category=magsafe" className={pillClass(isMagsafe)}>
        MagSafe Gear
      </Link>
      <Link href="/design-your-case" className={pillClass(isDesign)}>
        <Palette className={`w-3.5 h-3.5 ${isDesign ? "text-black" : "text-yellow-400"}`} />
        Design Your Case
      </Link>
      <Link href="/shop?brand=Apple" className={pillClass(isApple)}>
        Apple Store
      </Link>
    </nav>
  );
}

export function Header() {
  const router = useRouter();
  const totalItems = useCartStore((s) => s.totalItems);
  const openCart = useCartStore((s) => s.openCart);
  const [itemsCount, setItemsCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setItemsCount(totalItems());
  }, [totalItems]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { models: [], products: [] };

    const models: { brand: string; model: string }[] = [];
    BRANDS.forEach((b) => {
      b.models.forEach((m) => {
        if (m.toLowerCase().includes(q) || b.name.toLowerCase().includes(q)) {
          models.push({ brand: b.name, model: m });
        }
      });
    });

    const products = PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.compatibleModels.some((m) => m.toLowerCase().includes(q))
    ).slice(0, 4);

    return { models: models.slice(0, 5), products };
  }, [searchQuery]);

  const handleModelSelect = (model: string) => {
    setSearchFocused(false);
    setSearchQuery("");
    router.push(`/shop?model=${encodeURIComponent(model)}`);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#0a0a0a]/95 backdrop-blur-md transition-colors">
        {/* Top Banner */}
        <div className="bg-black text-white text-[11px] sm:text-xs font-semibold py-1.5 px-3 text-center border-b border-yellow-400/30">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 sm:gap-4 flex-wrap">
            <span className="inline-block w-2 h-2 rounded-full bg-yellow-400 animate-pulse shrink-0" />
            <span>
              USE CODE{" "}
              <span className="bg-yellow-400 text-black px-1.5 py-0.5 rounded font-black tracking-wider">
                INDIAFIRST
              </span>{" "}
              FOR 10% OFF
            </span>
            <span className="hidden sm:inline text-zinc-500">|</span>
            <span className="hidden sm:inline text-yellow-400 font-bold">FREE SHIPPING ON ₹500+</span>
            <span className="hidden sm:inline text-zinc-500">|</span>
            <span className="hidden sm:inline">PREPAID ORDERS ONLY</span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Hamburger + Brand Logo */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="w-10 h-10 rounded-xl flex items-center justify-center border border-zinc-200 dark:border-zinc-800 hover:bg-yellow-400 hover:text-black hover:border-yellow-400 text-zinc-800 dark:text-zinc-200 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link
              href="/"
              className="flex items-center shrink-0 group min-h-[44px] bg-black dark:bg-transparent px-2.5 py-1 rounded-xl"
            >
              <Image
                src="/images/logo.svg"
                alt="SastaCover"
                width={180}
                height={36}
                className="h-8 sm:h-9 w-auto object-contain group-hover:scale-105 transition-transform dark:brightness-110"
                priority
              />
            </Link>
          </div>

          {/* Model-wise Search Bar - Desktop & Tablet */}
          <div ref={searchRef} className="hidden md:flex flex-1 max-w-lg relative">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                onFocus={() => setSearchFocused(true)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && searchQuery.trim()) {
                    setSearchFocused(false);
                    router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
                  }
                }}
                placeholder="Search by phone model (e.g. iPhone 16 Pro, S24 Ultra)..."
                className="w-full text-xs sm:text-sm pl-11 pr-4 py-2.5 rounded-full border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 transition-all"
              />
              <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
            </div>

            {/* Live Model-wise Dropdown */}
            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-50">
                {searchResults.models.length === 0 && searchResults.products.length === 0 ? (
                  <div className="p-4 text-xs text-zinc-500 text-center">
                    No models or products found for &ldquo;{searchQuery}&rdquo;
                  </div>
                ) : (
                  <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {searchResults.models.length > 0 && (
                      <div className="p-2">
                        <p className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                          Phone Models
                        </p>
                        {searchResults.models.map((item) => (
                          <button
                            key={item.model}
                            onClick={() => handleModelSelect(item.model)}
                            className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-yellow-400/20 rounded-xl transition-colors text-left"
                          >
                            <span>
                              <span className="text-zinc-400 mr-1.5">{item.brand}</span>
                              {item.model}
                            </span>
                            <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
                          </button>
                        ))}
                      </div>
                    )}
                    {searchResults.products.length > 0 && (
                      <div className="p-2">
                        <p className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                          Products
                        </p>
                        {searchResults.products.map((p) => (
                          <Link
                            key={p.id}
                            href={`/product/${p.id}`}
                            onClick={() => setSearchFocused(false)}
                            className="flex items-center justify-between px-3 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-yellow-400/20 rounded-xl transition-colors"
                          >
                            <span className="truncate pr-2">{p.title}</span>
                            <span className="font-bold text-black dark:text-yellow-400 shrink-0">
                              ₹{p.price}
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href="/orders"
              className="hidden lg:inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 font-semibold transition"
            >
              <Package className="w-3.5 h-3.5" />
              Orders
            </Link>

            <Link
              href="/login"
              aria-label="Login"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 font-semibold transition"
            >
              <User className="w-3.5 h-3.5" />
              Login
            </Link>

            <ThemeToggle />

            <Link
              href="/shop"
              aria-label="Wishlist"
              className="w-10 h-10 rounded-full flex items-center justify-center border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 transition-colors"
            >
              <Heart className="w-4 h-4" />
            </Link>

            <button
              onClick={() => openCart()}
              aria-label="Cart"
              className="relative flex items-center justify-center h-10 px-3 sm:px-4 rounded-full bg-yellow-400 hover:bg-yellow-500 text-black font-black text-xs sm:text-sm gap-1.5 sm:gap-2 shadow-sm transition-transform active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Bag</span>
              {itemsCount > 0 && (
                <span className="ml-0.5 bg-black text-yellow-400 text-[11px] font-black w-5 h-5 rounded-full flex items-center justify-center">
                  {itemsCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Input */}
        <div className="md:hidden px-3 pb-2.5 pt-0.5">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && searchQuery.trim()) {
                  router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
                }
              }}
              placeholder="Search phone model (iPhone 17, S24 Ultra)..."
              className="w-full text-xs pl-9 pr-4 py-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
            />
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Desktop Quick Category Bar */}
        <div className="hidden md:block bg-black text-white border-t border-zinc-800">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 h-11 flex items-center justify-between gap-4">
            <Suspense fallback={<div className="h-7" />}>
              <DesktopCategoryBar />
            </Suspense>
            <span className="text-[11px] font-bold text-yellow-400">
              Buy 2 Get 10% OFF · Buy 3+ Get 15% OFF
            </span>
          </div>
        </div>
      </header>

      {/* Hamburger Slide-out Drawer (Covers & Screenguards + Quick Links) */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <div className="relative w-80 max-w-[85vw] bg-white dark:bg-[#0a0a0a] h-full shadow-2xl z-10 flex flex-col border-r border-zinc-200 dark:border-zinc-800">
            <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-black text-white">
              <span className="font-black text-base tracking-tight">
                SASTA<span className="text-yellow-400">COVER</span> MENU
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-zinc-800 text-zinc-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-4 space-y-2">
              <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                Main Categories
              </p>
              <Link
                href="/shop?category=cases-covers"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between px-3 py-3 rounded-xl bg-yellow-400/15 hover:bg-yellow-400/30 text-zinc-900 dark:text-white font-bold text-sm transition-colors"
              >
                <span className="flex items-center gap-3">
                  <Shield className="w-4 h-4 text-yellow-500" />
                  Covers &amp; Cases
                </span>
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link
                href="/shop?category=tempered-glass"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between px-3 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 hover:bg-yellow-400/20 text-zinc-900 dark:text-white font-bold text-sm transition-colors"
              >
                <span className="flex items-center gap-3">
                  <Maximize2 className="w-4 h-4 text-yellow-500" />
                  Screenguards &amp; Glass
                </span>
                <ChevronRight className="w-4 h-4" />
              </Link>

              <div className="pt-4">
                <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  Explore
                </p>
                <Link
                  href="/design-your-case"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900 text-sm font-semibold text-zinc-700 dark:text-zinc-200"
                >
                  <Palette className="w-4 h-4 text-yellow-500" />
                  Design Your Case
                </Link>
                <Link
                  href="/shop"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900 text-sm font-semibold text-zinc-700 dark:text-zinc-200"
                >
                  <ShoppingBag className="w-4 h-4 text-yellow-500" />
                  Shop All Products
                </Link>
                <Link
                  href="/orders"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900 text-sm font-semibold text-zinc-700 dark:text-zinc-200"
                >
                  <Package className="w-4 h-4 text-yellow-500" />
                  Track Your Orders
                </Link>
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900 text-sm font-semibold text-zinc-700 dark:text-zinc-200"
                >
                  <User className="w-4 h-4 text-yellow-500" />
                  Login / Account
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
