"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  Palette,
  Package,
  ChevronRight,
  ChevronDown,
  Plus,
  Minus,
  User,
  Grid,
  Smartphone,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/common/social-icons";
import { toModelSlug } from "@/lib/catalog-helpers";
import { ThemeToggle } from "@/components/theme-toggle";
import { TopPromoBanner } from "@/components/home/top-promo-banner";
import { useCartStore } from "@/lib/cart-store";
import { useWishlist } from "@/lib/wishlist-store";
import { useIsClient } from "@/lib/use-client-storage";
import { useStorefrontConfig, useStorefrontProducts } from "@/lib/storefront-config";
import { BRANDS } from "@/data/mock-data";
import { Suspense, useEffect, useState, useMemo, useRef } from "react";

interface MegaMenuCategory {
  id: string;
  heading: string;
  links: { label: string; href: string }[];
}

// 3 Mega-Menu Categories with exact 14 Subcategory Links (5 + 4 + 5)
const VIEW_ALL_MEGA_CATEGORIES: MegaMenuCategory[] = [
  {
    id: "cases-covers",
    heading: "Cases & Covers",
    links: [
      { label: "Phone Cases", href: "/shop?category=cases-covers" },
      { label: "Stylish Cases", href: "/shop?category=cases-covers&q=MagSafe" },
      { label: "Tablet Cases", href: "/shop?category=cases-covers&q=Tablet" },
      { label: "MacBook Cases", href: "/shop?category=cases-covers&q=MacBook" },
      { label: "Customize Cases", href: "/design-your-case" },
    ],
  },
  {
    id: "screen-guards",
    heading: "Screen Guards",
    links: [
      { label: "Phone Screen Guard", href: "/shop?category=tempered-glass" },
      { label: "Camera Protectors", href: "/shop?category=tempered-glass&q=Camera" },
      { label: "Tablet Screen Guard", href: "/shop?category=tempered-glass&q=Tablet" },
      { label: "iPad Screen Guard", href: "/shop?category=tempered-glass&q=iPad" },
    ],
  },
  {
    id: "accessories",
    heading: "Accessories",
    links: [
      { label: "AirPods Cases", href: "/shop?category=wireless-audio&q=AirPods" },
      { label: "Charger Cases", href: "/shop?category=fast-chargers&q=Charger" },
      { label: "Phone Charms", href: "/shop?q=Charm" },
      { label: "Watch Accessories", href: "/shop?category=watch-accessories" },
      { label: "Mobile Skins", href: "/shop?q=Skin" },
    ],
  },
];

const QUICK_CATEGORY_PILLS = [
  { label: "MagSafe Cases", href: "/shop?category=magsafe" },
  { label: "Privacy Glass", href: "/shop?category=tempered-glass&q=Privacy" },
  { label: "Braided Cables", href: "/shop?category=cables" },
  { label: "Car Mounts", href: "/shop?category=car-accessories" },
  { label: "Wireless Audio", href: "/shop?category=wireless-audio" },
];

function DesktopMegaMenuBar() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const { discounts } = useStorefrontConfig();

  const isViewAllActive = pathname === "/shop";
  const isCustomActive = pathname === "/design-your-case";

  useEffect(() => {
    if (!megaOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMegaOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [megaOpen]);

  const itemClass = (active: boolean) =>
    active
      ? "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[4px] bg-yellow-400 text-black text-xs font-black transition-colors"
      : "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[4px] text-xs font-bold text-zinc-200 hover:bg-zinc-800 hover:text-yellow-400 transition-colors";

  return (
    <div
      className="relative hidden md:block bg-black text-white border-t border-zinc-800"
      onMouseLeave={() => setMegaOpen(false)}
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 h-10 flex items-center justify-between gap-4">
        {/* Strictly 3 Main Navigation Items on Desktop */}
        <nav aria-label="Primary categories" className="flex items-center gap-2">
          <div onMouseEnter={() => setMegaOpen(true)} className="relative">
            <Link
              href="/shop"
              aria-haspopup="true"
              aria-expanded={megaOpen}
              onClick={() => setMegaOpen(false)}
              className={itemClass(isViewAllActive || megaOpen)}
            >
              <Grid className={`w-3.5 h-3.5 ${isViewAllActive || megaOpen ? "text-black" : "text-yellow-400"}`} />
              <span>View All Products</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  megaOpen ? "rotate-180" : ""
                }`}
              />
            </Link>
          </div>

          <Link href="/#device-selector" className={itemClass(false)}>
            <Smartphone className="w-3.5 h-3.5 text-yellow-400" />
            <span>Shop for Your Phone</span>
          </Link>

          <Link href="/design-your-case" className={itemClass(isCustomActive)}>
            <Palette className={`w-3.5 h-3.5 ${isCustomActive ? "text-black" : "text-yellow-400"}`} />
            <span>Custom Designs</span>
          </Link>
        </nav>

        <Link
          href="/bundles"
          className="text-[11px] font-black px-2.5 py-1 rounded-[4px] bg-yellow-400/15 hover:bg-yellow-400 text-yellow-400 hover:text-black border border-yellow-400/40 transition-colors"
        >
          Buy 2 Get {discounts.buy2DiscountPercent}% OFF · Buy 3+ Get {discounts.buy3DiscountPercent}% OFF →
        </Link>
      </div>

      {/* View All Products Mega Menu Dropdown (3 Categories, 14 Subcategory Links) */}
      {megaOpen && (
        <div className="absolute left-0 right-0 top-full bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 shadow-2xl z-50 animate-slide-down">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 py-5 grid grid-cols-12 gap-6">
            {VIEW_ALL_MEGA_CATEGORIES.map((cat) => (
              <div key={cat.id} className="col-span-3 space-y-2.5">
                <p className="text-[11px] font-black uppercase tracking-wider text-yellow-600 dark:text-yellow-400 border-b border-zinc-100 dark:border-zinc-800 pb-1.5">
                  {cat.heading}
                </p>
                <ul className="space-y-1">
                  {cat.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        onClick={() => setMegaOpen(false)}
                        className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-yellow-400 flex items-center justify-between py-1 transition-colors"
                      >
                        <span>{l.label}</span>
                        <ChevronRight className="w-3 h-3 text-zinc-400" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Featured Promo Box inside Mega Menu */}
            <div className="col-span-3 flex flex-col justify-between gap-3">
              <Link
                href="/product/magsafe-anti-yellowing-iphone-17-pro"
                onClick={() => setMegaOpen(false)}
                className="group flex items-center gap-3 p-3 rounded-[4px] bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 transition-colors"
              >
                <div className="relative w-16 h-16 rounded-[4px] overflow-hidden shrink-0 bg-zinc-800">
                  <Image
                    src="/images/products/magsafe-case.jpg"
                    alt="MagSafe Anti-Yellowing Case"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div>
                  <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded-[4px] bg-yellow-400 text-black">
                    Bestseller
                  </span>
                  <h4 className="text-xs font-black text-black dark:text-white mt-1">
                    iPhone 17 Pro MagSafe
                  </h4>
                  <p className="text-[11px] text-zinc-500">₹180 · 56% OFF</p>
                </div>
              </Link>
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1.5">
                  Trending &amp; New Categories
                </p>
                <div className="flex flex-wrap gap-1">
                  {QUICK_CATEGORY_PILLS.map((pill) => (
                    <Link
                      key={pill.label}
                      href={pill.href}
                      onClick={() => setMegaOpen(false)}
                      className="px-2 py-1 rounded-[4px] bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 text-[10px] font-bold text-zinc-700 dark:text-zinc-300 transition-colors"
                    >
                      {pill.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <Link
                  href="/bundles"
                  onClick={() => setMegaOpen(false)}
                  className="py-2 rounded-[4px] bg-black dark:bg-zinc-900 border border-yellow-400 text-yellow-400 text-[11px] font-black text-center hover:bg-yellow-400 hover:text-black transition-colors"
                >
                  Bundle Deals
                </Link>
                <Link
                  href="/shop"
                  onClick={() => setMegaOpen(false)}
                  className="py-2 rounded-[4px] bg-yellow-400 hover:bg-yellow-300 text-black text-[11px] font-black text-center transition-colors"
                >
                  All Products →
                </Link>
              </div>
            </div>

            {/* 3-Column Utility Row: My Account | WhatsApp | Track Order */}
            <div className="col-span-12 pt-3 border-t border-zinc-100 dark:border-zinc-800 grid grid-cols-3 gap-3">
              <Link
                href="/login"
                onClick={() => setMegaOpen(false)}
                className="flex items-center justify-center gap-2 py-2 px-3 rounded-[4px] bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 text-xs font-bold text-zinc-800 dark:text-zinc-100 transition-colors"
              >
                <User className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
                <span>My Account</span>
              </Link>
              <a
                href="https://wa.me/918586037909?text=Hi%20VMobile%20City%2C%20I%20have%20an%20enquiry"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMegaOpen(false)}
                className="flex items-center justify-center gap-2 py-2 px-3 rounded-[4px] bg-emerald-600/10 border border-emerald-500/40 hover:bg-emerald-600 text-emerald-600 dark:text-emerald-400 hover:text-white text-xs font-bold transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                <span>WhatsApp</span>
              </a>
              <Link
                href="/orders"
                onClick={() => setMegaOpen(false)}
                className="flex items-center justify-center gap-2 py-2 px-3 rounded-[4px] bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 text-xs font-bold text-zinc-800 dark:text-zinc-100 transition-colors"
              >
                <Package className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
                <span>Track Order</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const router = useRouter();
  const isClient = useIsClient();
  const totalItems = useCartStore((s) => s.totalItems);
  const openCart = useCartStore((s) => s.openCart);
  const { count: rawWishlistCount } = useWishlist();
  const itemsCount = isClient ? totalItems() : 0;
  const wishlistCount = isClient ? rawWishlistCount : 0;
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileProductsExpanded, setMobileProductsExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const { discounts } = useStorefrontConfig();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const allProducts = useStorefrontProducts();
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { models: [], products: [] };

    const models: { brand: string; brandSlug: string; model: string }[] = [];
    BRANDS.forEach((b) => {
      b.models.forEach((m) => {
        if (m.toLowerCase().includes(q) || b.name.toLowerCase().includes(q)) {
          models.push({ brand: b.name, brandSlug: b.slug, model: m });
        }
      });
    });

    const products = allProducts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.compatibleModels.some((m) => m.toLowerCase().includes(q))
    ).slice(0, 4);

    return { models: models.slice(0, 5), products };
  }, [allProducts, searchQuery]);

  const handleModelSelect = (brandSlug: string, model: string) => {
    setSearchFocused(false);
    setSearchQuery("");
    router.push(`/brand/${brandSlug}/${toModelSlug(model)}`);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 w-full border-b border-zinc-800 bg-[#0a0a0a]/95 text-white backdrop-blur-md transition-colors">
        <TopPromoBanner />
        <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 h-14 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Hamburger + Brand Logo */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="w-9 h-9 rounded-[4px] flex items-center justify-center border border-zinc-800 hover:bg-yellow-400 hover:text-black hover:border-yellow-400 text-zinc-200 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link href="/" className="flex items-center shrink-0 group min-h-[40px] px-1 py-1">
              <Image
                src="/images/logo.svg"
                alt="VMobile City"
                width={175}
                height={34}
                className="h-7 sm:h-8 w-auto object-contain group-hover:scale-105 transition-transform"
                priority
              />
            </Link>
          </div>

          {/* Model-wise Search Bar - Desktop & Tablet */}
          <div ref={searchRef} className="hidden md:flex flex-1 max-w-lg relative">
            <div className="relative w-full">
              <input
                type="text"
                aria-label="Search phone model, case, or screen guard"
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
                placeholder="Search phone model, MagSafe case, tempered glass..."
                className="w-full text-xs sm:text-sm pl-10 pr-4 py-2 rounded-[4px] border border-zinc-700 bg-zinc-900 focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-zinc-100 placeholder:text-zinc-400 transition-all"
              />
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>

            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1.5 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[4px] shadow-2xl overflow-hidden z-50 animate-slide-down">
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
                            key={`${item.brandSlug}-${item.model}`}
                            onClick={() => handleModelSelect(item.brandSlug, item.model)}
                            className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-yellow-400/20 rounded-[4px] transition-colors text-left"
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
                            className="flex items-center justify-between px-3 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-yellow-400/20 rounded-[4px] transition-colors"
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
          <div className="flex items-center gap-1.5">
            <Link
              href="/orders"
              className="hidden lg:inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-[4px] border border-zinc-800 hover:bg-zinc-900 text-zinc-200 font-semibold transition"
            >
              <Package className="w-3.5 h-3.5 text-yellow-400" />
              Orders
            </Link>

            <Link
              href="/login"
              aria-label="Login"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-[4px] border border-zinc-800 hover:bg-zinc-900 text-zinc-200 font-semibold transition"
            >
              <User className="w-3.5 h-3.5 text-yellow-400" />
              Login
            </Link>

            <ThemeToggle />

            <Link
              href="/wishlist"
              aria-label={`Wishlist with ${wishlistCount} saved items`}
              className="relative w-9 h-9 rounded-[4px] flex items-center justify-center border border-zinc-800 hover:bg-zinc-900 hover:border-yellow-400 text-zinc-200 transition-colors"
            >
              <Heart className={`w-4 h-4 ${wishlistCount > 0 ? "text-red-500 fill-red-500" : ""}`} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-yellow-400 text-black text-[9px] font-black w-4 h-4 rounded-[4px] flex items-center justify-center shadow">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => openCart()}
              aria-label={`Shopping bag with ${itemsCount} items`}
              className="relative flex items-center justify-center h-9 px-3 sm:px-4 rounded-[4px] bg-yellow-400 hover:bg-yellow-300 text-black font-black text-xs sm:text-sm gap-1.5 shadow-sm transition-transform active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Bag</span>
              {itemsCount > 0 && (
                <span className="ml-0.5 bg-black text-yellow-400 text-[10px] font-black w-4 h-4 rounded-[4px] flex items-center justify-center">
                  {itemsCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Input */}
        <div className="md:hidden px-3 pb-2 pt-0.5">
          <div className="relative">
            <input
              type="text"
              aria-label="Search products on mobile"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && searchQuery.trim()) {
                  router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
                }
              }}
              placeholder="Search phone model (iPhone 17, S24 Ultra)..."
              className="w-full text-xs pl-9 pr-4 py-2 rounded-[4px] border border-zinc-700 bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-zinc-100 placeholder:text-zinc-400"
            />
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Desktop Mega Menu Bar (3 Main Navigation Items) */}
        <Suspense fallback={<div className="hidden md:block h-10 bg-black" />}>
          <DesktopMegaMenuBar />
        </Suspense>
      </header>

      {/* Mobile & Drawer Navigation: Strictly 3 Main Navigation Items */}
      {menuOpen && (
        <div role="dialog" aria-modal="true" aria-label="Navigation menu" className="fixed inset-0 z-50 flex">
          <div
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs animate-fade-in"
          />
          <aside className="relative w-80 max-w-[85vw] bg-white dark:bg-[#0a0a0a] h-full shadow-2xl z-10 flex flex-col border-r border-zinc-200 dark:border-zinc-800 animate-slide-left">
            <div className="px-4 py-3.5 border-b border-zinc-800 flex items-center justify-between bg-black text-white">
              <Image
                src="/images/logo.svg"
                alt="VMobile City"
                width={150}
                height={30}
                className="h-6 w-auto object-contain"
              />
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-8 h-8 rounded-[4px] flex items-center justify-center hover:bg-zinc-800 text-zinc-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-3 space-y-2">
              {/* Main Item 1: View All Products (Closed by Default, Same Categories as Desktop) */}
              <div className="border border-zinc-200 dark:border-zinc-800 rounded-[4px] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMobileProductsExpanded(!mobileProductsExpanded)}
                  aria-expanded={mobileProductsExpanded}
                  className="w-full flex items-center justify-between px-3 py-2.5 bg-zinc-100 dark:bg-zinc-900 hover:border-yellow-400 text-zinc-900 dark:text-white font-black text-xs"
                >
                  <span className="flex items-center gap-2">
                    <Grid className="w-4 h-4 text-yellow-500" />
                    View All Products
                  </span>
                  <span
                    className={`transition-transform duration-200 ${
                      mobileProductsExpanded ? "rotate-180" : "rotate-0"
                    }`}
                  >
                    {mobileProductsExpanded ? (
                      <Minus className="w-4 h-4 text-yellow-500" />
                    ) : (
                      <Plus className="w-4 h-4 text-yellow-500" />
                    )}
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    mobileProductsExpanded
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="p-2.5 space-y-3 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800">
                      {VIEW_ALL_MEGA_CATEGORIES.map((cat) => (
                        <div key={cat.id}>
                          <p className="text-[10px] font-black uppercase tracking-wider text-yellow-600 dark:text-yellow-400 pb-1 border-b border-zinc-200 dark:border-zinc-800 mb-1">
                            {cat.heading}
                          </p>
                          <ul className="space-y-0.5">
                            {cat.links.map((l) => (
                              <li key={l.label}>
                                <Link
                                  href={l.href}
                                  onClick={() => setMenuOpen(false)}
                                  className="flex items-center justify-between py-1.5 px-2 rounded-[4px] text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-yellow-400/15 hover:text-black dark:hover:text-yellow-400 transition-colors"
                                >
                                  <span>{l.label}</span>
                                  <ChevronRight className="w-3 h-3 text-zinc-400" />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1.5">
                          Trending &amp; New Categories
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {QUICK_CATEGORY_PILLS.map((pill) => (
                            <Link
                              key={pill.label}
                              href={pill.href}
                              onClick={() => setMenuOpen(false)}
                              className="px-2 py-1 rounded-[4px] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 text-[10px] font-bold text-zinc-700 dark:text-zinc-300"
                            >
                              {pill.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        <Link
                          href="/bundles"
                          onClick={() => setMenuOpen(false)}
                          className="py-2 rounded-[4px] bg-yellow-400 text-black text-[11px] font-black text-center"
                        >
                          Bundle Deals
                        </Link>
                        <Link
                          href="/shop"
                          onClick={() => setMenuOpen(false)}
                          className="py-2 rounded-[4px] bg-black dark:bg-zinc-900 border border-zinc-700 text-yellow-400 text-[11px] font-black text-center"
                        >
                          All Products →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Item 2: Shop for Your Phone */}
              <Link
                href="/#device-selector"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between px-3 py-3 rounded-[4px] bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 text-zinc-900 dark:text-white font-black text-xs transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-yellow-500" />
                  Shop for Your Phone
                </span>
                <ChevronRight className="w-4 h-4 text-zinc-400" />
              </Link>

              {/* Main Item 3: Custom Designs */}
              <Link
                href="/design-your-case"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between px-3 py-3 rounded-[4px] bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 text-zinc-900 dark:text-white font-black text-xs transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-yellow-500" />
                  Custom Designs
                </span>
                <ChevronRight className="w-4 h-4 text-zinc-400" />
              </Link>

              {/* Dynamic Bundle Offer CTA (Matches Desktop Top Bar) */}
              <Link
                href="/bundles"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2.5 rounded-[4px] bg-yellow-400 text-black font-black text-[11px]"
              >
                <span>
                  Buy 2 Get {discounts.buy2DiscountPercent}% OFF · Buy 3+ Get{" "}
                  {discounts.buy3DiscountPercent}% OFF
                </span>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
              </Link>

              {/* 3-Column Utility Row: My Account | WhatsApp | Track Order */}
              <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-3 gap-1.5">
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-[4px] border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 text-[10px] font-bold text-zinc-700 dark:text-zinc-200 text-center"
                >
                  <User className="w-3.5 h-3.5 text-yellow-500" />
                  <span>My Account</span>
                </Link>
                <a
                  href="https://wa.me/918586037909?text=Hi%20VMobile%20City%2C%20I%20have%20an%20enquiry"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-[4px] border border-emerald-500/40 bg-emerald-600/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold text-center"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
                <Link
                  href="/orders"
                  onClick={() => setMenuOpen(false)}
                  className="flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-[4px] border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 text-[10px] font-bold text-zinc-700 dark:text-zinc-200 text-center"
                >
                  <Package className="w-3.5 h-3.5 text-yellow-500" />
                  <span>Track Order</span>
                </Link>
              </div>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
