"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/lib/cart-store";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { Trash2, Plus, Minus, ArrowRight, Tag, ShieldCheck } from "lucide-react";

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalPrice } = useCartStore();
  const [coupon, setCoupon] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");

  const totalQty = items.reduce((acc, i) => acc + i.quantity, 0);
  const subtotal = totalPrice();

  // Bulk discount: 2 pcs = 10% off, 3+ pcs = 15% off
  const bulkRate = totalQty >= 3 ? 0.15 : totalQty === 2 ? 0.1 : 0;
  const bulkDiscount = Math.round(subtotal * bulkRate);

  const afterBulk = subtotal - bulkDiscount;
  const shipping = afterBulk >= 500 || afterBulk === 0 ? 0 : 49;
  const finalTotal = Math.max(0, afterBulk - couponDiscount + shipping);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (coupon.trim().toUpperCase() === "INDIAFIRST") {
      const d = Math.round(afterBulk * 0.1);
      setCouponDiscount(d);
      setCouponMsg(`Applied! Saved ₹${d}`);
    } else {
      setCouponDiscount(0);
      setCouponMsg("Invalid code. Try INDIAFIRST");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5">
      <Breadcrumbs items={[{ label: "Cart" }]} />
      <h1 className="text-2xl font-black text-black dark:text-white mb-6">
        Shopping Cart ({totalQty})
      </h1>

      {items.length === 0 ? (
        <div className="p-12 text-center bg-zinc-50 dark:bg-zinc-900 rounded-[4px] border border-zinc-200 dark:border-zinc-800 space-y-4">
          <p className="text-sm font-bold text-zinc-500">Your cart is empty.</p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[4px] bg-yellow-400 text-black font-black text-sm"
          >
            Continue Shopping <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Items */}
          <div className="lg:col-span-2 space-y-3">
            <div className="p-3 rounded-[4px] bg-yellow-400/20 border border-yellow-400/40 text-xs font-bold text-black dark:text-yellow-300">
              Bundle &amp; Save: Buy 2 pieces for 10% OFF · Buy 3+ pieces for 15% OFF!
            </div>

            {items.map((item) => (
              <div
                key={`${item.id}-${item.selectedModel}`}
                className="flex gap-4 p-4 rounded-[4px] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800"
              >
                <div className="relative w-20 h-20 rounded-[4px] overflow-hidden bg-zinc-100 shrink-0">
                  <Image src={item.image} alt={item.title} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-black dark:text-white truncate">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-500 mt-0.5">Model: {item.selectedModel}</p>
                  {item.customDetails && (
                    <p className="text-[11px] text-yellow-600 dark:text-yellow-400 font-semibold mt-0.5">
                      {item.customDetails}
                    </p>
                  )}
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm font-black text-black dark:text-white">
                      ₹{item.price}
                    </span>
                    {item.mrp && (
                      <span className="text-xs text-zinc-400 line-through">₹{item.mrp}</span>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-zinc-400 hover:text-red-500"
                    aria-label="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-2 border border-zinc-200 dark:border-zinc-800 rounded-lg px-2 py-1">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-black w-4 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[4px] p-5 h-fit space-y-4">
            <h2 className="text-base font-black text-black dark:text-white">
              Order Summary
            </h2>

            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Coupon (INDIAFIRST)"
                  className="w-full pl-8 pr-3 py-2 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs font-bold"
                />
                <Tag className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-[4px] bg-black dark:bg-yellow-400 text-white dark:text-black text-xs font-black"
              >
                Apply
              </button>
            </form>
            {couponMsg && <p className="text-xs font-bold text-emerald-600">{couponMsg}</p>}

            <div className="space-y-2 text-xs border-t border-zinc-200 dark:border-zinc-800 pt-3">
              <div className="flex justify-between">
                <span className="text-zinc-500">Subtotal (Incl. of all taxes)</span>
                <span className="font-bold">₹{subtotal}</span>
              </div>
              {bulkDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Bundle Discount ({Math.round(bulkRate * 100)}%)</span>
                  <span>-₹{bulkDiscount}</span>
                </div>
              )}
              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Coupon Discount</span>
                  <span>-₹{couponDiscount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-zinc-500">Shipping</span>
                <span className="font-bold text-emerald-600">
                  {shipping === 0 ? "FREE" : `₹${shipping}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-black text-black dark:text-white pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <span>Total</span>
                <span>₹{finalTotal}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="w-full py-3.5 rounded-[4px] bg-yellow-400 hover:bg-yellow-300 text-black font-black text-sm flex items-center justify-center gap-2 transition-colors"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </Link>

            <p className="text-[11px] text-zinc-500 flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              Prepaid Orders Only · UPI &amp; Razorpay
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
