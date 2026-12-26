"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  Shield,
  Maximize2,
  Package,
  ChevronRight,
  ChevronDown,
  User,
  Zap,
  Headphones,
  Watch,
  Disc,
  Grid,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { useCartStore } from "@/lib/cart-store";
import { BRANDS, CATEGORIES, PRODUCTS } from "@/data/mock-data";
import { Suspense, useEffect, useState, useMemo, useRef } from "react";

interface MegaMenuSection {
  key: string;
  label: string;
  href: string;
  columns: {
    heading: string;
    links: { label: string; href: string }[];
  }[];
  featured: {
    title: string;
    subtitle: string;
    href: string;
    image: string;
  };
}

const MEGA_MENUS: MegaMenuSection[] = [
  {
    key: "covers",
    label: "Covers",
    href: "/shop?category=cases-covers",
    columns: [
      {
        heading: "Popular Cover Styles",
        links: [
          { label: "Anti-Yellowing Clear Covers", href: "/shop?category=cases-covers" },
          { label: "MagSafe Black Border Covers", href: "/product/magsafe-anti-yellowing-iphone-17-pro" },
          { label: "Frosted Matte Covers", href: "/shop?category=cases-covers" },
          { label: "Camera Stand Ring Covers", href: "/shop?category=cases-covers" },
        ],
      },
      {
        heading: "Shop Covers by Brand",
        links: [
          { label: "Apple iPhone Covers", href: "/brand/apple" },
          { label: "Samsung Galaxy Covers", href: "/brand/samsung" },
          { label: "OnePlus Covers", href: "/brand/oneplus" },
          { label: "Nothing & Pixel Covers", href: "/brand/nothing" },
        ],
      },
    ],
    featured: {
      title: "iPhone 17 Pro MagSafe Cover",
      subtitle: "Anti-Yellowing · Flat ₹180",
      href: "/product/magsafe-anti-yellowing-iphone-17-pro",
      image: "/images/products/magsafe-case.jpg",
    },
  },
  {
    key: "cases",
    label: "Cases",
    href: "/shop?category=magsafe",
    columns: [
      {
        heading: "Protective Cases",
        links: [
          { label: "MagSafe Magnetic Cases", href: "/shop?category=magsafe" },
          { label: "10ft Drop Armor Cases", href: "/shop?category=cases-covers" },
          { label: "Customise Photo Cases", href: "/design-your-case" },
          { label: "Shockproof Bumper Cases", href: "/shop?category=cases-covers" },
        ],
      },
      {
        heading: "Screenguards & Lens",
        links: [
          { label: "9H Edge-to-Edge Glass", href: "/shop?category=tempered-glass" },
          { label: "28° Privacy Screenguards", href: "/shop?category=tempered-glass" },
          { label: "Camera Lens Protectors", href: "/shop?category=tempered-glass" },
        ],
      },
    ],
    featured: {
      title: "AeroShield Frosted MagSafe",
      subtitle: "N52 Magnet · ₹299",
      href: "/product/prod-1",
      image: "/images/products/custom-cases.jpg",
    },
  },
  {
    key: "accessories",
    label: "Accessories",
    href: "/shop?category=fast-chargers",
    columns: [
      {
        heading: "Audio & Wearables",
        links: [
          { label: "Wireless Audio (Up to 40% OFF)", href: "/shop?category=wireless-audio" },
          { label: "Watch Accessories (Up to 50% OFF)", href: "/shop?category=watch-accessories" },
          { label: "MagSafe Qi2 Wireless Chargers", href: "/shop?category=magsafe" },
        ],
      },
      {
        heading: "Power & Auto",
        links: [
          { label: "65W / 120W GaN Fast Chargers", href: "/shop?category=fast-chargers" },
          { label: "100W Braided Type-C Cables", href: "/shop?category=cables" },
          { label: "Magnetic Car Mounts", href: "/shop?category=car-accessories" },
        ],
      },
    ],
    featured: {
      title: "65W GaN Dual Fast Charger",
      subtitle: "Flash Sale · ₹999",
      href: "/product/prod-3",
      image: "/images/products/fast-charger.jpg",
    },
  },
];

function DesktopMegaMenuBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);

  const activeMenu = MEGA_MENUS.find((m) => m.key === hoveredMenu) || null;

  const isAllProducts = pathname === "/shop" && !category && !searchParams.get("brand");
  const isCases = pathname === "/shop" && category === "cases-covers";
  const isMagsafe = pathname === "/shop" && category === "magsafe";
  const isGlass = pathname === "/shop" && category === "tempered-glass";
  const isAudio = pathname === "/shop" && category === "wireless-audio";
  const isWatch = pathname === "/shop" && category === "watch-accessories";

  const linkClass = (active: boolean) =>
    active
      ? "inline-flex items-center gap-1 px-3 py-1.5 rounded-[4px] bg-yellow-400 text-black text-xs font-black transition-colors"
      : "inline-flex items-center gap-1 px-3 py-1.5 rounded-[4px] text-xs font-bold text-zinc-200 hover:bg-zinc-800 hover:text-yellow-400 transition-colors";

  return (
    <div
      className="relative hidden md:block bg-black text-white border-t border-zinc-800"
      onMouseLeave={() => setHoveredMenu(null)}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-10 flex items-center justify-between gap-4">
        <nav className="flex items-center gap-1">
          {MEGA_MENUS.map((menu) => {
            const isActive =
              (menu.key === "covers" && isCases) ||
              (menu.key === "cases" && isMagsafe) ||
              (menu.key === "accessories" && (isAudio || isWatch));
            return (
              <div
                key={menu.key}
                onMouseEnter={() => setHoveredMenu(menu.key)}
                className="relative"
              >
                <Link href={menu.href} className={linkClass(isActive || hoveredMenu === menu.key)}>
                  <span>{menu.label}</span>
                  <ChevronDown className="w-3 h-3 opacity-80" />
                </Link>
              </div>
            );
          })}

          <Link href="/shop?category=tempered-glass" className={linkClass(isGlass)}>
            <Maximize2 className="w-3 h-3 text-yellow-400" />
            <span>Screenguards</span>
          </Link>

          <Link href="/shop" className={linkClass(isAllProducts)}>
            <Grid className="w-3 h-3 text-yellow-400" />
            <span>All Products</span>
          </Link>
        </nav>

        <span className="text-[11px] font-bold text-yellow-400">
          Buy 2 Get 10% OFF · Buy 3+ Get 15% OFF
        </span>
      </div>

      {/* Hover Mega Menu Dropdown */}
      {activeMenu && (
        <div className="absolute left-0 right-0 top-full bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 shadow-2xl z-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 grid grid-cols-12 gap-6">
            {activeMenu.columns.map((col) => (
              <div key={col.heading} className="col-span-4 space-y-2.5">
                <p className="text-[11px] font-black uppercase tracking-wider text-yellow-600 dark:text-yellow-400 border-b border-zinc-100 dark:border-zinc-800 pb-1.5">
                  {col.heading}
                </p>
                <ul className="space-y-1.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        onClick={() => setHoveredMenu(null)}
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

            {/* Featured Card */}
            <div className="col-span-4">
              <Link
                href={activeMenu.featured.href}
                onClick={() => setHoveredMenu(null)}
                className="group flex items-center gap-3.5 p-3 rounded-[4px] bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 transition-colors"
              >
                <div className="relative w-20 h-20 rounded-[4px] overflow-hidden shrink-0 bg-zinc-800">
                  <Image
                    src={activeMenu.featured.image}
                    alt={activeMenu.featured.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div>
                  <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded-[4px] bg-yellow-400 text-black">
                    Featured
                  </span>
                  <h4 className="text-xs font-black text-black dark:text-white mt-1.5">
                    {activeMenu.featured.title}
                  </h4>
                  <p className="text-[11px] text-zinc-500 mt-0.5">
                    {activeMenu.featured.subtitle}
                  </p>
                </div>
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
        p.brand.toLowerCase().includes(q) ||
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
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Hamburger + Brand Logo */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="w-9 h-9 rounded-[4px] flex items-center justify-center border border-zinc-200 dark:border-zinc-800 hover:bg-yellow-400 hover:text-black hover:border-yellow-400 text-zinc-800 dark:text-zinc-200 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link
              href="/"
              className="flex items-center shrink-0 group min-h-[40px] bg-black dark:bg-transparent px-2 py-1 rounded-[4px]"
            >
              <Image
                src="/images/logo.svg"
                alt="SastaCover"
                width={170}
                height={34}
                className="h-7 sm:h-8 w-auto object-contain group-hover:scale-105 transition-transform dark:brightness-110"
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
                placeholder="Search phone model, MagSafe case, tempered glass..."
                className="w-full text-xs sm:text-sm pl-10 pr-4 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 transition-all"
              />
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>

            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1.5 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[4px] shadow-2xl overflow-hidden z-50">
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
              className="hidden lg:inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-[4px] border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 font-semibold transition"
            >
              <Package className="w-3.5 h-3.5" />
              Orders
            </Link>

            <Link
              href="/login"
              aria-label="Login"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-[4px] border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 font-semibold transition"
            >
              <User className="w-3.5 h-3.5" />
              Login
            </Link>

            <ThemeToggle />

            <Link
              href="/shop"
              aria-label="Wishlist"
              className="w-9 h-9 rounded-[4px] flex items-center justify-center border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 transition-colors"
            >
              <Heart className="w-4 h-4" />
            </Link>

            <button
              onClick={() => openCart()}
              aria-label="Cart"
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
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && searchQuery.trim()) {
                  router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
                }
              }}
              placeholder="Search phone model (iPhone 17, S24 Ultra)..."
              className="w-full text-xs pl-9 pr-4 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
            />
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Desktop Mega Menu Bar */}
        <Suspense fallback={<div className="hidden md:block h-10 bg-black" />}>
          <DesktopMegaMenuBar />
        </Suspense>
      </header>

      {/* Redesigned Left Sidebar / Navigation Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <aside className="relative w-80 max-w-[85vw] bg-white dark:bg-[#0a0a0a] h-full shadow-2xl z-10 flex flex-col border-r border-zinc-200 dark:border-zinc-800">
            <div className="px-4 py-3.5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-black text-white">
              <div>
                <span className="font-black text-sm tracking-tight block">
                  SASTA<span className="text-yellow-400">COVER</span>
                </span>
                <span className="text-[10px] text-zinc-400 font-semibold">
                  Browse Categories &amp; Brands
                </span>
              </div>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-8 h-8 rounded-[4px] flex items-center justify-center hover:bg-zinc-800 text-zinc-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-3 space-y-4">
              {/* Protection & Covers */}
              <div>
                <p className="px-2 pb-1.5 text-[10px] font-black uppercase tracking-wider text-zinc-400">
                  Covers &amp; Protection
                </p>
                <div className="space-y-1">
                  <Link
                    href="/shop?category=cases-covers"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-[4px] bg-yellow-400/15 hover:bg-yellow-400/30 text-zinc-900 dark:text-white font-bold text-xs transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Shield className="w-4 h-4 text-yellow-500" />
                      Cases &amp; Anti-Yellowing Covers
                    </span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/shop?category=magsafe"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-[4px] hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-800 dark:text-zinc-200 font-semibold text-xs transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Disc className="w-4 h-4 text-yellow-500" />
                      MagSafe &amp; Wireless
                    </span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/shop?category=tempered-glass"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-[4px] hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-800 dark:text-zinc-200 font-semibold text-xs transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Maximize2 className="w-4 h-4 text-yellow-500" />
                      Screenguards &amp; Privacy Glass
                    </span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Audio, Watch & Power */}
              <div>
                <p className="px-2 pb-1.5 text-[10px] font-black uppercase tracking-wider text-zinc-400">
                  Tech &amp; Accessories
                </p>
                <div className="space-y-1">
                  <Link
                    href="/shop?category=wireless-audio"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-[4px] hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-800 dark:text-zinc-200 font-semibold text-xs transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Headphones className="w-4 h-4 text-yellow-500" />
                      Wireless Audio (40% OFF)
                    </span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/shop?category=watch-accessories"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-[4px] hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-800 dark:text-zinc-200 font-semibold text-xs transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Watch className="w-4 h-4 text-yellow-500" />
                      Watch Accessories (50% OFF)
                    </span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/shop?category=fast-chargers"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-[4px] hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-800 dark:text-zinc-200 font-semibold text-xs transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Zap className="w-4 h-4 text-yellow-500" />
                      GaN Chargers &amp; Cables
                    </span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* All Categories */}
              <div>
                <p className="px-2 pb-1.5 text-[10px] font-black uppercase tracking-wider text-zinc-400">
                  All Categories ({CATEGORIES.length})
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      href={cat.slug === "custom-covers" ? "/design-your-case" : `/shop?category=${cat.slug}`}
                      onClick={() => setMenuOpen(false)}
                      className="px-2.5 py-2 rounded-[4px] bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800 hover:border-yellow-400 text-[11px] font-bold text-zinc-800 dark:text-zinc-200 truncate"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-1">
                <Link
                  href="/shop"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-[4px] hover:bg-zinc-100 dark:hover:bg-zinc-900 text-xs font-bold text-zinc-700 dark:text-zinc-200"
                >
                  <ShoppingBag className="w-4 h-4 text-yellow-500" />
                  Shop All Products
                </Link>
                <Link
                  href="/orders"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-[4px] hover:bg-zinc-100 dark:hover:bg-zinc-900 text-xs font-bold text-zinc-700 dark:text-zinc-200"
                >
                  <Package className="w-4 h-4 text-yellow-500" />
                  Track Your Orders
                </Link>
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-[4px] hover:bg-zinc-100 dark:hover:bg-zinc-900 text-xs font-bold text-zinc-700 dark:text-zinc-200"
                >
                  <User className="w-4 h-4 text-yellow-500" />
                  Login / Account
                </Link>
              </div>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
