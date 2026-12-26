"use client";

import { useState } from "react";
import {
  ShieldCheck,
  Truck,
  RefreshCw,
  Award,
  MessageCircle,
  Camera,
  Mail,
  Phone,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";

const FOOTER_SECTIONS = [
  {
    id: "shop",
    title: "Shop Covers & Gear",
    links: [
      { label: "MagSafe Anti-Yellowing Cases", href: "/shop?category=cases-covers" },
      { label: "9H Edge-to-Edge Screenguards", href: "/shop?category=tempered-glass" },
      { label: "Wireless Audio (Up to 40% OFF)", href: "/shop?category=wireless-audio" },
      { label: "Watch Accessories (Up to 50% OFF)", href: "/shop?category=watch-accessories" },
      { label: "Customised Phone Covers", href: "/design-your-case" },
    ],
  },
  {
    id: "brands",
    title: "Shop by Brand",
    links: [
      { label: "Apple iPhone Cases", href: "/brand/apple" },
      { label: "Samsung Galaxy Cases", href: "/brand/samsung" },
      { label: "OnePlus Covers", href: "/brand/oneplus" },
      { label: "Xiaomi / Redmi Covers", href: "/brand/xiaomi" },
      { label: "Nothing & Pixel Cases", href: "/brand/nothing" },
    ],
  },
  {
    id: "care",
    title: "Customer Care",
    links: [
      { label: "Track Your Order", href: "/orders" },
      { label: "All Products", href: "/shop" },
      { label: "Shopping Cart", href: "/cart" },
      { label: "Journal & Buying Guides", href: "/blog" },
      { label: "Login / Account", href: "/login" },
    ],
  },
];

export function Footer() {
  const [openSection, setOpenSection] = useState<string | null>("shop");

  const toggleSection = (id: string) => {
    setOpenSection((prev) => (prev === id ? null : id));
  };

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0a0a0a] text-zinc-600 dark:text-zinc-400 pb-20 md:pb-6 transition-colors">
      {/* Compact Trust & Guarantee Bar */}
      <div className="border-b border-zinc-200 dark:border-zinc-800 py-5 bg-zinc-50 dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-[4px] bg-yellow-400 text-black flex items-center justify-center shrink-0">
              <Truck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-black text-black dark:text-white">Free Shipping ₹500+</h4>
              <p className="text-[10px] text-zinc-500">Fast 2-4 day Pan-India dispatch</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-[4px] bg-black dark:bg-zinc-800 text-yellow-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-black text-black dark:text-white">100% Prepaid Secure</h4>
              <p className="text-[10px] text-zinc-500">UPI, GPay, PhonePe &amp; Razorpay</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-[4px] bg-yellow-400 text-black flex items-center justify-center shrink-0">
              <RefreshCw className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-black text-black dark:text-white">7-Day Replacement</h4>
              <p className="text-[10px] text-zinc-500">Hassle-free replacement</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-[4px] bg-black dark:bg-zinc-800 text-yellow-400 flex items-center justify-center shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-black text-black dark:text-white">Premium Quality</h4>
              <p className="text-[10px] text-zinc-500">Anti-yellowing &amp; drop-tested</p>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Multi-Column Footer */}
      <div className="hidden md:grid max-w-7xl mx-auto px-6 lg:px-8 py-8 grid-cols-4 gap-8">
        {FOOTER_SECTIONS.map((sec) => (
          <div key={sec.id}>
            <h5 className="font-black text-xs text-black dark:text-white mb-3 uppercase tracking-wider">
              {sec.title}
            </h5>
            <ul className="space-y-2 text-xs">
              {sec.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-yellow-500 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h5 className="font-black text-xs text-black dark:text-white mb-3 uppercase tracking-wider">
            Contact &amp; Connect
          </h5>
          <ul className="space-y-2 text-xs mb-3">
            <li className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
              <span>support@sastacover.com</span>
            </li>
          </ul>
          <div className="flex flex-col gap-2 mb-3">
            <a
              href="https://wa.me/919876543210?text=Hi%20SastaCover%2C%20I%20have%20an%20enquiry"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-[4px] bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-[4px] bg-black dark:bg-white text-white dark:text-black hover:bg-yellow-400 hover:text-black font-bold text-xs transition-colors"
            >
              <Camera className="w-4 h-4" />
              Follow on Instagram
            </a>
          </div>
          <div className="flex flex-wrap gap-1.5 text-[10px] font-bold">
            <span className="px-2 py-0.5 rounded-[4px] bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">UPI</span>
            <span className="px-2 py-0.5 rounded-[4px] bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">Razorpay</span>
            <span className="px-2 py-0.5 rounded-[4px] bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">GPay</span>
            <span className="px-2 py-0.5 rounded-[4px] bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">PhonePe</span>
          </div>
        </div>
      </div>

      {/* Mobile Accordion Footer (SastaCover style) */}
      <div className="md:hidden px-3 py-4 divide-y divide-zinc-200 dark:divide-zinc-800">
        {FOOTER_SECTIONS.map((sec) => {
          const isOpen = openSection === sec.id;
          return (
            <div key={sec.id} className="py-2.5">
              <button
                type="button"
                onClick={() => toggleSection(sec.id)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between text-left py-1 text-xs font-black uppercase tracking-wider text-black dark:text-white"
              >
                <span>{sec.title}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-yellow-400" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <ul className="pt-2 pb-1 space-y-2 text-xs">
                  {sec.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="block py-0.5 text-zinc-600 dark:text-zinc-400 hover:text-yellow-500"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}

        {/* Mobile Contact & Social */}
        <div className="pt-4 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-yellow-500" /> +91 98765 43210
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-yellow-500" /> support@sastacover.com
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <a
              href="https://wa.me/919876543210?text=Hi%20SastaCover%2C%20I%20have%20an%20enquiry"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-[4px] bg-emerald-500 text-white font-bold text-xs"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-[4px] bg-black dark:bg-white text-white dark:text-black font-bold text-xs"
            >
              <Camera className="w-4 h-4" />
              Instagram
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-zinc-500">
        <p>© 2026 SastaCover. All rights reserved.</p>
        <p>Prepaid Orders Only · Pan-India Express Delivery</p>
      </div>
    </footer>
  );
}
