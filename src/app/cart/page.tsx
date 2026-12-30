"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/lib/cart-store";
import {
  calculateOrderTotals,
  resolveCouponDiscount,
  useStorefrontConfig,
} from "@/lib/storefront-config";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { Trash2, Plus, Minus, ArrowRight, Tag, ShieldCheck } from "lucide-react";

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeItem,
    appliedCoupon,
    setAppliedCoupon,
    clearCoupon,
  } = useCartStore();
  const config = useStorefrontConfig();
  const { discounts } = config;
  const [couponInput, setCouponInput] = useState("");
  const [couponMsg, setCouponMsg] = useState("");

  const {
    totalQty,
    subtotal,
    bulkRate,
    bulkDiscount,
    afterBulk,
    couponDiscount,
    shipping,
    finalTotal,
  } = calculateOrderTotals(items, config, appliedCoupon);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = resolveCouponDiscount(couponInput, afterBulk, config);
    if (res.valid) {
      setAppliedCoupon(couponInput);
      setCouponInput("");
      setCouponMsg(`Applied! Saved ₹${res.discount}`);
    } else {
      setCouponMsg(res.error || `Invalid code. Try ${discounts.couponCode}`);
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 py-5">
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
              Bundle &amp; Save: Buy 2 pieces for {discounts.buy2DiscountPercent}% OFF · Buy 3+ pieces for {discounts.buy3DiscountPercent}% OFF!
            </div>

            {items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-4 rounded-[4px] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800"
              >
                <div className="relative w-20 h-20 rounded-[4px] overflow-hidden bg-zinc-100 shrink-0">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="80px"
                    unoptimized={item.image.startsWith("http") || item.image.startsWith("data:")}
                    className="object-cover"
                  />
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
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="text-zinc-500 dark:text-zinc-400 hover:text-red-500"
                    aria-label={`Remove ${item.title} from cart`}
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <div className="flex items-center gap-2 border border-zinc-200 dark:border-zinc-800 rounded-lg px-2 py-1">
                    <button
                      type="button"
                      aria-label={`Decrease quantity for ${item.title}`}
                      onClick={() => updateQuantity(item.id, -1)}
                    >
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <span className="text-xs font-black w-4 text-center">{item.quantity}</span>
                    <button
                      type="button"
                      aria-label={`Increase quantity for ${item.title}`}
                      onClick={() => updateQuantity(item.id, 1)}
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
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

            {appliedCoupon && couponDiscount > 0 ? (
              <div className="flex items-center justify-between px-3 py-2 rounded-[4px] bg-emerald-500/10 border border-emerald-500/30 text-xs">
                <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  {appliedCoupon} (-₹{couponDiscount})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    clearCoupon();
                    setCouponMsg("");
                  }}
                  className="text-[11px] font-bold text-zinc-500 hover:text-red-500"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    aria-label="Promo coupon code"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder={`Coupon (${discounts.couponCode})`}
                    className="w-full pl-8 pr-3 py-2 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs font-bold uppercase placeholder:normal-case"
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
            )}
            {couponMsg && (
              <p className={`text-xs font-bold ${couponDiscount > 0 ? "text-emerald-600" : "text-red-500"}`}>
                {couponMsg}
              </p>
            )}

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
                  <span>Coupon ({appliedCoupon})</span>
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
