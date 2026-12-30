"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Navigation,
  Phone,
  Truck,
  Store,
  ShieldCheck,
  CheckCircle2,
  User,
} from "lucide-react";
import { STORE_LOCATIONS, StoreLocation } from "@/data/mock-data";
import { useCartStore } from "@/lib/cart-store";
import {
  calculateOrderTotals,
  resolveCouponDiscount,
  useStorefrontConfig,
} from "@/lib/storefront-config";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { Tag } from "lucide-react";

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, appliedCoupon, setAppliedCoupon, clearCoupon, clearCart } = useCartStore();
  const config = useStorefrontConfig();
  const [isLoggedIn] = useState(() =>
    typeof window !== "undefined" ? Boolean(localStorage.getItem("vmobilecity_user")) : false
  );

  const [deliveryMode, setDeliveryMode] = useState<"ship" | "pickup">("ship");
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [selectedStore, setSelectedStore] = useState<StoreLocation>(STORE_LOCATIONS[0]);
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "razorpay">("upi");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");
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
  } = calculateOrderTotals(items, config, appliedCoupon, deliveryMode === "pickup");

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = resolveCouponDiscount(couponInput, afterBulk, config);
    if (res.valid) {
      setAppliedCoupon(couponInput);
      setCouponInput("");
      setCouponMsg(`Applied! Saved ₹${res.discount}`);
    } else {
      setCouponMsg(res.error || "Invalid coupon code");
    }
  };

  const sortedStores = useMemo(() => {
    return STORE_LOCATIONS.map((s) => ({
      ...s,
      distanceKm: userCoords
        ? Number(haversineKm(userCoords.lat, userCoords.lng, s.lat, s.lng).toFixed(1))
        : null,
    })).sort((a, b) => (a.distanceKm ?? 9999) - (b.distanceKm ?? 9999));
  }, [userCoords]);

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      },
      () => {
        // Fallback to Delhi center if permission denied
        setUserCoords({ lat: 28.6139, lng: 77.209 });
      }
    );
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = `VMC-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder = {
      id: orderId,
      date: new Date().toLocaleDateString("en-IN"),
      total: finalTotal,
      subtotal,
      discountSaved: bulkDiscount + couponDiscount,
      couponCode: couponDiscount > 0 ? appliedCoupon : null,
      status: "Confirmed (Prepaid)",
      deliveryMode,
      paymentMethod: paymentMethod === "upi" ? "UPI Instant" : "Razorpay",
      customerName: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      store: deliveryMode === "pickup" ? selectedStore.name : null,
      items: items.map((i) => ({ title: i.title, qty: i.quantity, model: i.selectedModel })),
    };

    try {
      const existing = JSON.parse(localStorage.getItem("vmobilecity_orders") || "[]");
      localStorage.setItem("vmobilecity_orders", JSON.stringify([newOrder, ...existing]));
      window.dispatchEvent(new Event("vmobilecity-orders-updated"));
    } catch {
      // ignore
    }

    clearCart();
    router.push(`/orders?new=${orderId}`);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 py-5">
      <Breadcrumbs items={[{ label: "Cart", href: "/cart" }, { label: "Checkout" }]} />
      <h1 className="text-2xl font-black text-black dark:text-white mb-6">
        Checkout (Prepaid Only)
      </h1>

      {!isLoggedIn && (
        <div className="mb-6 p-4 rounded-[4px] bg-yellow-400/20 border border-yellow-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-black dark:text-yellow-300">
            <User className="w-4 h-4 shrink-0" />
            <span>Have an account? Login via Email / WhatsApp / SMS for faster checkout.</span>
          </div>
          <Link
            href="/login"
            className="px-4 py-2 rounded-[4px] bg-black text-yellow-400 text-xs font-black shrink-0"
          >
            Login Now
          </Link>
        </div>
      )}

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Delivery Mode Tabs */}
          <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[4px] p-5">
            <h2 className="text-base font-black text-black dark:text-white mb-4">
              1. Delivery Option
            </h2>
            <div className="grid grid-cols-2 gap-3 mb-5">
              <button
                type="button"
                onClick={() => setDeliveryMode("ship")}
                className={`py-3 px-4 rounded-[4px] border text-xs sm:text-sm font-black flex items-center justify-center gap-2 transition-colors ${
                  deliveryMode === "ship"
                    ? "bg-yellow-400 text-black border-yellow-400"
                    : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
                }`}
              >
                <Truck className="w-4 h-4" />
                Ship at Address
              </button>
              <button
                type="button"
                onClick={() => setDeliveryMode("pickup")}
                className={`py-3 px-4 rounded-[4px] border text-xs sm:text-sm font-black flex items-center justify-center gap-2 transition-colors ${
                  deliveryMode === "pickup"
                    ? "bg-yellow-400 text-black border-yellow-400"
                    : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
                }`}
              >
                <Store className="w-4 h-4" />
                Pickup from Store
              </button>
            </div>

            {/* Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name *"
                className="px-3.5 py-2.5 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs font-semibold"
              />
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="WhatsApp / Mobile *"
                className="px-3.5 py-2.5 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs font-semibold"
              />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Gmail / Email *"
                className="px-3.5 py-2.5 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs font-semibold"
              />
            </div>

            {deliveryMode === "ship" ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House No, Street, Landmark *"
                  className="sm:col-span-2 px-3.5 py-2.5 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs font-semibold"
                />
                <input
                  required
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="PIN Code *"
                  className="px-3.5 py-2.5 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs font-semibold"
                />
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <p className="text-xs font-bold text-zinc-600 dark:text-zinc-400">
                    Select a nearby VMobile City store for free pickup:
                  </p>
                  <button
                    type="button"
                    onClick={handleUseLocation}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black dark:bg-white text-yellow-400 dark:text-black text-xs font-black"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    Use My Current Location
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {sortedStores.map((store) => (
                    <div
                      key={store.id}
                      onClick={() => setSelectedStore(store)}
                      className={`p-3.5 rounded-[4px] border cursor-pointer transition-all ${
                        selectedStore.id === store.id
                          ? "border-yellow-400 bg-yellow-400/10"
                          : "border-zinc-200 dark:border-zinc-800"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-xs font-black text-black dark:text-white">
                          {store.name}
                        </h3>
                        {store.distanceKm !== null && (
                          <span className="text-[10px] font-black px-2 py-0.5 rounded bg-yellow-400 text-black shrink-0">
                            {store.distanceKm} km
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-zinc-500 mt-1 flex items-start gap-1">
                        <MapPin className="w-3 h-3 shrink-0 mt-0.5" />
                        {store.address}
                      </p>
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-zinc-200/60 dark:border-zinc-800 text-[11px]">
                        <span className="font-bold flex items-center gap-1 text-zinc-700 dark:text-zinc-300">
                          <Phone className="w-3 h-3 text-yellow-500" />
                          {store.phone}
                        </span>
                        <a
                          href={`https://www.google.com/maps/dir/?api=1&destination=${store.lat},${store.lng}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="font-black text-yellow-600 dark:text-yellow-400 hover:underline"
                        >
                          Get Directions →
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Payment: Prepaid Only */}
          <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[4px] p-5">
            <h2 className="text-base font-black text-black dark:text-white mb-3">
              2. Payment Method (Prepaid Orders Only)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod("upi")}
                className={`p-3.5 rounded-[4px] border text-left transition-all ${
                  paymentMethod === "upi"
                    ? "border-yellow-400 bg-yellow-400/15"
                    : "border-zinc-200 dark:border-zinc-800"
                }`}
              >
                <p className="text-xs font-black text-black dark:text-white">
                  UPI (GPay / PhonePe / Paytm)
                </p>
                <p className="text-[11px] text-zinc-500 mt-0.5">Instant zero-fee UPI</p>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("razorpay")}
                className={`p-3.5 rounded-[4px] border text-left transition-all ${
                  paymentMethod === "razorpay"
                    ? "border-yellow-400 bg-yellow-400/15"
                    : "border-zinc-200 dark:border-zinc-800"
                }`}
              >
                <p className="text-xs font-black text-black dark:text-white">
                  Razorpay (Cards / Netbanking / Wallets)
                </p>
                <p className="text-[11px] text-zinc-500 mt-0.5">100% Secure Checkout</p>
              </button>
            </div>
          </div>
        </div>

        {/* Checkout Summary */}
        <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[4px] p-5 h-fit space-y-4">
          <h2 className="text-base font-black text-black dark:text-white">
            Checkout Summary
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
            <div className="flex gap-2">
              <input
                type="text"
                aria-label="Checkout coupon code"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleApplyCoupon(e);
                  }
                }}
                placeholder={`Coupon (${config.discounts.couponCode})`}
                className="flex-1 px-3 py-2 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs font-bold uppercase placeholder:normal-case"
              />
              <button
                type="button"
                onClick={handleApplyCoupon}
                className="px-3.5 py-2 rounded-[4px] bg-black dark:bg-yellow-400 text-white dark:text-black text-xs font-black"
              >
                Apply
              </button>
            </div>
          )}
          {couponMsg && (
            <p className={`text-xs font-bold ${couponDiscount > 0 ? "text-emerald-600" : "text-red-500"}`}>
              {couponMsg}
            </p>
          )}

          <div className="space-y-2 text-xs border-t border-zinc-200 dark:border-zinc-800 pt-3">
            <div className="flex justify-between">
              <span className="text-zinc-500">Items ({totalQty})</span>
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
              <span>Payable Total</span>
              <span>₹{finalTotal}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={items.length === 0}
            className="w-full py-3.5 rounded-[4px] bg-yellow-400 hover:bg-yellow-300 text-black font-black text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
          >
            <CheckCircle2 className="w-4 h-4" />
            Pay ₹{finalTotal} &amp; Place Order
          </button>

          <p className="text-[11px] text-zinc-500 flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            Order updates sent on WhatsApp &amp; Gmail
          </p>
        </div>
      </form>
    </div>
  );
}
