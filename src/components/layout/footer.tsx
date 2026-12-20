import { ShieldCheck, Truck, RefreshCw, Award, MessageCircle, Camera, Mail, Phone } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0a0a0a] text-zinc-600 dark:text-zinc-400 pb-20 md:pb-8 transition-colors">
      {/* Trust & Guarantee Bar */}
      <div className="border-b border-zinc-200 dark:border-zinc-800 py-7 bg-zinc-50 dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-yellow-400 text-black flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-black dark:text-white">Free Shipping ₹500+</h4>
              <p className="text-[11px] text-zinc-500">Fast 2-4 day Pan-India dispatch</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-black dark:bg-zinc-800 text-yellow-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-black dark:text-white">100% Prepaid Secure</h4>
              <p className="text-[11px] text-zinc-500">UPI, GPay, PhonePe &amp; Razorpay</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-yellow-400 text-black flex items-center justify-center shrink-0">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-black dark:text-white">7-Day Replacement</h4>
              <p className="text-[11px] text-zinc-500">Hassle-free replacement</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-black dark:bg-zinc-800 text-yellow-400 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-black dark:text-white">Premium Quality</h4>
              <p className="text-[11px] text-zinc-500">Anti-yellowing &amp; drop-tested</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Columns (SastaCover style) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h5 className="font-black text-sm text-black dark:text-white mb-3.5 uppercase tracking-wide">
            Shop Covers
          </h5>
          <ul className="space-y-2 text-xs sm:text-sm">
            <li><Link href="/shop?category=cases-covers" className="hover:text-yellow-500 transition-colors">iPhone 17 &amp; 16 Cases</Link></li>
            <li><Link href="/shop?category=tempered-glass" className="hover:text-yellow-500 transition-colors">Tempered Screenguards</Link></li>
            <li><Link href="/shop?category=magsafe" className="hover:text-yellow-500 transition-colors">MagSafe Anti-Yellowing</Link></li>
            <li><Link href="/design-your-case" className="hover:text-yellow-500 transition-colors">Customised Covers</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="font-black text-sm text-black dark:text-white mb-3.5 uppercase tracking-wide">
            Customer Care
          </h5>
          <ul className="space-y-2 text-xs sm:text-sm">
            <li><Link href="/orders" className="hover:text-yellow-500 transition-colors">Track Your Order</Link></li>
            <li><Link href="/shop" className="hover:text-yellow-500 transition-colors">All Products</Link></li>
            <li><Link href="/cart" className="hover:text-yellow-500 transition-colors">Shopping Cart</Link></li>
            <li><Link href="/login" className="hover:text-yellow-500 transition-colors">Login / Account</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="font-black text-sm text-black dark:text-white mb-3.5 uppercase tracking-wide">
            Contact Us
          </h5>
          <ul className="space-y-2.5 text-xs sm:text-sm">
            <li className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
              <span>support@sastacover.com</span>
            </li>
          </ul>
        </div>

        <div>
          <h5 className="font-black text-sm text-black dark:text-white mb-3.5 uppercase tracking-wide">
            Connect &amp; Pay
          </h5>
          <div className="flex flex-col gap-2.5 mb-4">
            <a
              href="https://wa.me/919876543210?text=Hi%20SastaCover%2C%20I%20have%20an%20enquiry"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-black dark:bg-white text-white dark:text-black hover:bg-yellow-400 hover:text-black font-bold text-xs transition-colors"
            >
              <Camera className="w-4 h-4" />
              Follow on Instagram
            </a>
          </div>
          <div className="flex flex-wrap gap-1.5 text-[10px] font-bold">
            <span className="px-2 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">UPI</span>
            <span className="px-2 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">Razorpay</span>
            <span className="px-2 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">GPay</span>
            <span className="px-2 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">PhonePe</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
        <p>© 2026 SastaCover. All rights reserved.</p>
        <p>Prepaid Orders Only · Pan-India Express Delivery</p>
      </div>
    </footer>
  );
}
