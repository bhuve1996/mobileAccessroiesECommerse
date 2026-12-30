"use client";

import { useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  Truck,
  RefreshCw,
  Award,
  Clock,
  Smartphone,
  ChevronLeft,
  ChevronRight,
  PackageSearch,
  Plus,
  Minus,
  ArrowUp,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import { useStorefrontConfig } from "@/lib/storefront-config";
import { InstagramIcon, WhatsAppIcon, YouTubeIcon } from "@/components/common/social-icons";

const FOOTER_SECTIONS = [
  {
    id: "support",
    title: "Customer Support",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "Shipping Policy", href: "/policies/shipping" },
      { label: "Refund & Return Policy", href: "/policies/refund-return" },
      { label: "Cancellation Policy", href: "/policies/cancellation" },
    ],
  },
  {
    id: "quick",
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "Shop All", href: "/shop" },
      { label: "Latest Arrivals", href: "/shop?q=Latest" },
      { label: "Best Sellers", href: "/shop?category=cases-covers" },
      { label: "Bundle & Save Offers", href: "/bundles" },
    ],
  },
  {
    id: "categories",
    title: "Shop Categories",
    links: [
      { label: "Phone Cases", href: "/shop?category=cases-covers" },
      { label: "Screen Guards", href: "/shop?category=tempered-glass" },
      { label: "Fast Chargers", href: "/shop?category=fast-chargers" },
      { label: "Watch Accessories", href: "/shop?category=watch-accessories" },
      { label: "Custom Designs", href: "/design-your-case" },
    ],
  },
  {
    id: "contact",
    title: "Contact Us",
    links: [
      { label: "support@vmobilecity.com", href: "mailto:support@vmobilecity.com", external: true },
      { label: "+91 85860 37909", href: "tel:+918586037909", external: true },
      {
        label: "WhatsApp Support",
        href: "https://wa.me/918586037909?text=Hi%20VMobile%20City%2C%20I%20have%20an%20enquiry",
        external: true,
      },
      { label: "Track My Order", href: "/orders" },
    ],
  },
];

const PAYMENT_BADGES = [
  { short: "Razorpay", full: "Razorpay Secure" },
  { short: "UPI", full: "UPI / GPay" },
  { short: "Credit", full: "Credit Card" },
  { short: "Debit", full: "Debit Card" },
  { short: "NetBanking", full: "NetBanking" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/policies/privacy-policy" },
  { label: "Terms & Conditions", href: "/policies/terms" },
  { label: "Refund & Return Policy", href: "/policies/refund-return" },
];

export function Footer() {
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const trustScrollRef = useRef<HTMLDivElement>(null);
  const { discounts } = useStorefrontConfig();

  const trustItems = [
    {
      title: `Free Shipping ₹${discounts.freeShippingThreshold}+`,
      desc: "Fast 2-4 day Pan-India dispatch",
      icon: Truck,
      accent: "yellow" as const,
    },
    {
      title: "100% Prepaid Secure",
      desc: "UPI, GPay, PhonePe & Razorpay",
      icon: ShieldCheck,
      accent: "dark" as const,
    },
    {
      title: "7-Day Replacement",
      desc: "Hassle-free replacement",
      icon: RefreshCw,
      accent: "yellow" as const,
    },
    {
      title: "Premium Quality",
      desc: "Anti-yellowing & drop-tested",
      icon: Award,
      accent: "dark" as const,
    },
    {
      title: "24h Express Dispatch",
      desc: "Quick packing from local hubs",
      icon: Clock,
      accent: "yellow" as const,
    },
    {
      title: "100+ Phone Models",
      desc: "iPhone, Samsung, OnePlus & more",
      icon: Smartphone,
      accent: "dark" as const,
    },
  ];

  useEffect(() => {
    if (paused) return;
    const el = trustScrollRef.current;
    if (!el) return;
    const timer = setInterval(() => {
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: 260, behavior: "smooth" });
      }
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 180);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleSection = (id: string) => {
    setOpenSection((prev) => (prev === id ? null : id));
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-zinc-800 bg-[#171717] text-zinc-300 pb-20 md:pb-8">
      {/* Horizontal Auto-Scrolling Trust & Guarantee Bar */}
      <div
        className="border-b border-zinc-800 py-4 bg-[#111111]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setTimeout(() => setPaused(false), 2000)}
      >
        <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 relative flex items-center gap-2">
          <button
            type="button"
            onClick={() => trustScrollRef.current?.scrollBy({ left: -260, behavior: "smooth" })}
            aria-label="Scroll guarantees left"
            className="hidden sm:flex w-7 h-7 rounded-[4px] border border-zinc-700 bg-zinc-900 hover:border-yellow-400 hover:bg-yellow-400 hover:text-black text-zinc-300 items-center justify-center shrink-0 transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>

          <div
            ref={trustScrollRef}
            className="flex-1 flex gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-none touch-auto py-0.5"
          >
            {trustItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="shrink-0 w-[68%] sm:w-[44%] md:w-[31%] lg:w-[24%] snap-start flex items-center gap-2.5 p-2.5 rounded-[4px] bg-zinc-900/90 border border-zinc-800"
                >
                  <div
                    className={`w-9 h-9 rounded-[4px] flex items-center justify-center shrink-0 ${
                      item.accent === "yellow"
                        ? "bg-yellow-400 text-black"
                        : "bg-zinc-800 text-yellow-400"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-black text-white truncate">{item.title}</h4>
                    <p className="text-[10px] text-zinc-400 truncate">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => trustScrollRef.current?.scrollBy({ left: 260, behavior: "smooth" })}
            aria-label="Scroll guarantees right"
            className="hidden sm:flex w-7 h-7 rounded-[4px] border border-zinc-700 bg-zinc-900 hover:border-yellow-400 hover:bg-yellow-400 hover:text-black text-zinc-300 items-center justify-center shrink-0 transition-colors"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Centered Footer Body */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4 space-y-8">
        {/* 1. Brand / About Section (Centered) */}
        <div className="text-center max-w-md mx-auto space-y-2.5">
          <Link href="/" className="inline-block">
            <span className="text-2xl sm:text-3xl font-black tracking-tight">
              <span className="text-yellow-400">v</span>
              <span className="text-white">mobile</span>
              <span className="text-yellow-400">city</span>
            </span>
          </Link>
          <p className="text-xs font-bold uppercase tracking-widest text-zinc-300">
            Mobile Accessories &amp; More
          </p>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Your trusted destination for premium MagSafe covers, 9H tempered glass, fast chargers, and custom phone cases across India.
          </p>
        </div>

        {/* 2. Quick Action Cards (Side by Side on Mobile & Desktop) */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 max-w-2xl mx-auto">
          <a
            href="https://wa.me/918586037909?text=Hi%20VMobile%20City%2C%20I%20have%20an%20enquiry"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 sm:gap-3.5 p-3 sm:p-4 rounded-[6px] bg-emerald-600 hover:bg-emerald-500 text-white transition-colors shadow-md"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0">
              <WhatsAppIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0 text-left">
              <p className="text-xs sm:text-sm font-black leading-tight truncate">
                WhatsApp Support
              </p>
              <p className="text-[10px] sm:text-xs text-emerald-100 truncate mt-0.5">
                Chat with us instantly.
              </p>
            </div>
          </a>

          <Link
            href="/orders"
            className="flex items-center gap-2.5 sm:gap-3.5 p-3 sm:p-4 rounded-[6px] bg-zinc-900 hover:bg-zinc-800 border border-yellow-400 text-white transition-colors shadow-md"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-yellow-400/15 text-yellow-400 flex items-center justify-center shrink-0">
              <PackageSearch className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0 text-left">
              <p className="text-xs sm:text-sm font-black leading-tight truncate">
                Track My Order
              </p>
              <p className="text-[10px] sm:text-xs text-zinc-400 truncate mt-0.5">
                Real-time order status.
              </p>
            </div>
          </Link>
        </div>

        {/* 3. Navigation: 4 Columns on Desktop, 4 Expandable Plus/Minus Accordions on Mobile */}
        <div className="hidden md:grid grid-cols-4 gap-8 max-w-5xl mx-auto border-t border-zinc-800 pt-7">
          {FOOTER_SECTIONS.map((sec) => (
            <div key={sec.id} className="space-y-2.5">
              <h5 className="text-xs font-black uppercase tracking-wider text-white">
                {sec.title}
              </h5>
              <ul className="space-y-2 text-xs">
                {sec.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-zinc-400 hover:text-yellow-400 transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-zinc-400 hover:text-yellow-400 transition-colors"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="md:hidden border-y border-zinc-800 divide-y divide-zinc-800">
          {FOOTER_SECTIONS.map((sec) => {
            const isOpen = openSection === sec.id;
            return (
              <div key={sec.id}>
                <button
                  type="button"
                  onClick={() => toggleSection(sec.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between py-3.5 text-left transition-colors hover:text-yellow-400"
                >
                  <span className="text-xs font-black uppercase tracking-wider text-white">
                    {sec.title}
                  </span>
                  <span
                    className={`transition-transform duration-200 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-yellow-400 shrink-0" />
                    ) : (
                      <Plus className="w-4 h-4 text-yellow-400 shrink-0" />
                    )}
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <ul className="pb-3.5 space-y-2 text-xs">
                      {sec.links.map((link) => (
                        <li key={link.label}>
                          {link.external ? (
                            <a
                              href={link.href}
                              target={link.href.startsWith("http") ? "_blank" : undefined}
                              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                              className="block py-0.5 text-zinc-400 hover:text-yellow-400 transition-colors"
                            >
                              {link.label}
                            </a>
                          ) : (
                            <Link
                              href={link.href}
                              className="block py-0.5 text-zinc-400 hover:text-yellow-400 transition-colors"
                            >
                              {link.label}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4. Newsletter Section */}
        <div className="max-w-md mx-auto text-center space-y-2.5">
          <h5 className="text-sm font-black text-white">Get Exclusive Deals &amp; Offers</h5>
          <p className="text-[11px] text-zinc-400">
            Sign up to receive updates on new arrivals and special offers.
          </p>
          {subscribed ? (
            <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[4px] bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4" />
              Subscribed! Watch your inbox for VMobile City drops.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                aria-label="Email address for exclusive deals and offers"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 text-xs px-3 py-2 rounded-[4px] bg-zinc-900 border border-zinc-700 text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-[4px] bg-yellow-400 hover:bg-yellow-300 text-black text-xs font-black shrink-0 transition-colors"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>

        {/* 5. Social Media Section (Centered Circular Outline Icons) */}
        <div className="text-center space-y-2.5">
          <p className="text-xs font-black uppercase tracking-wider text-zinc-300">Follow Us</p>
          <div className="flex items-center justify-center gap-3">
            <a
              href="https://www.instagram.com/vmobilecity?jplx=MXJvc2ZxcmJmNzIxaw=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow VMobile City on Instagram"
              className="w-10 h-10 rounded-full border border-zinc-600 bg-zinc-900 hover:border-yellow-400 flex items-center justify-center transition-colors"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a
              href="https://youtube.com/@vmobilecity?si=jMd3KIYwaObf4e7C"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Subscribe to VMobile City on YouTube"
              className="w-10 h-10 rounded-full border border-zinc-600 bg-zinc-900 hover:border-red-500 flex items-center justify-center transition-colors"
            >
              <YouTubeIcon className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* 6. Payment Methods (Single-Line Centered White Rectangular Badges) */}
        <div className="flex flex-nowrap items-center justify-center gap-1.5 sm:gap-2 overflow-x-auto scrollbar-none">
          {PAYMENT_BADGES.map((badge) => (
            <span
              key={badge.short}
              className="h-6 sm:h-7 px-2 sm:px-3 rounded-[4px] bg-white text-zinc-900 text-[9.5px] sm:text-[11px] font-black inline-flex items-center justify-center shadow-xs whitespace-nowrap shrink-0"
            >
              <span className="sm:hidden">{badge.short}</span>
              <span className="hidden sm:inline">{badge.full}</span>
            </span>
          ))}
        </div>

        {/* 7. Legal Links & Copyright */}
        <div className="border-t border-zinc-800 pt-5 space-y-2.5 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-zinc-400">
            {LEGAL_LINKS.map((item) => (
              <Link key={item.label} href={item.href} className="hover:text-yellow-400 transition-colors">
                {item.label}
              </Link>
            ))}
          </div>
          <p className="text-[11px] text-zinc-500">
            © 2026 VMobile City (www.vmobilecity.com). All Rights Reserved.
          </p>
        </div>
      </div>

      {/* Floating Blue Back to Top Button (Bottom-Left) */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-20 md:bottom-6 left-4 z-40 w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-500 text-white shadow-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95 animate-fade-up"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </footer>
  );
}
