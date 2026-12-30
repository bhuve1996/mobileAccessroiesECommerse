"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Package, CheckCircle2, Search, X, Truck } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/social-icons";
import Link from "next/link";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { useSyncedLocalStorage } from "@/lib/use-client-storage";

interface OrderRecord {
  id: string;
  date: string;
  total: number;
  subtotal?: number;
  discountSaved?: number;
  paymentMethod?: string;
  customerName?: string;
  phone?: string;
  status: string;
  deliveryMode: string;
  store?: string | null;
  items: { title: string; qty: number; model: string }[];
}

const EMPTY_ORDERS: OrderRecord[] = [];

function OrdersContent() {
  const searchParams = useSearchParams();
  const newOrderId = searchParams.get("new");
  const orders = useSyncedLocalStorage<OrderRecord[]>(
    "vmobilecity_orders",
    "vmobilecity-orders-updated",
    EMPTY_ORDERS
  );
  const [lookupInput, setLookupInput] = useState("");
  const [searchedQuery, setSearchedQuery] = useState("");

  const displayedOrders = useMemo(() => {
    const q = searchedQuery.trim().toLowerCase();
    if (!q) return orders;
    return orders.filter(
      (o) =>
        o.id.toLowerCase().includes(q) ||
        (o.phone && o.phone.toLowerCase().includes(q)) ||
        (o.customerName && o.customerName.toLowerCase().includes(q))
    );
  }, [orders, searchedQuery]);

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchedQuery(lookupInput);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 py-5 space-y-5">
      <Breadcrumbs items={[{ label: "Track Orders" }]} />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-black dark:text-white">
            Your Orders &amp; Live Tracking
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">
            Track prepaid orders, store pickups, or search by Order ID / Phone number.
          </p>
        </div>

        {/* Order Lookup Form */}
        <form onSubmit={handleTrackSubmit} className="flex gap-2 w-full md:w-96">
          <div className="relative flex-1">
            <input
              type="text"
              aria-label="Track order by ID or mobile number"
              value={lookupInput}
              onChange={(e) => {
                setLookupInput(e.target.value);
                if (!e.target.value.trim()) setSearchedQuery("");
              }}
              placeholder="Enter Order ID (VMC-...) or Phone"
              className="w-full pl-8 pr-8 py-2 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            {lookupInput && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setLookupInput("");
                  setSearchedQuery("");
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-[4px] bg-yellow-400 hover:bg-yellow-300 text-black text-xs font-black shrink-0 transition-colors"
          >
            Track
          </button>
        </form>
      </div>

      {newOrderId && (
        <div className="p-4 rounded-[4px] bg-emerald-500/15 border border-emerald-500/40 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
          <div className="text-xs sm:text-sm font-bold text-black dark:text-white">
            Order <span className="font-black">{newOrderId}</span> confirmed! Updates will also be shared on your WhatsApp &amp; Email.
          </div>
        </div>
      )}

      {displayedOrders.length === 0 ? (
        <div className="p-10 text-center bg-zinc-50 dark:bg-zinc-900 rounded-[4px] border border-zinc-200 dark:border-zinc-800 space-y-3">
          <Package className="w-8 h-8 text-zinc-400 mx-auto" />
          {searchedQuery ? (
            <>
              <p className="text-sm font-bold text-zinc-600 dark:text-zinc-300">
                No order found for &ldquo;{searchedQuery}&rdquo; on this device.
              </p>
              <p className="text-xs text-zinc-500 max-w-md mx-auto">
                Placed your order from another phone or browser? Message our support team directly on WhatsApp with your Order ID.
              </p>
              <div className="flex items-center justify-center gap-2 pt-1">
                <a
                  href={`https://wa.me/918586037909?text=${encodeURIComponent(
                    `Hi VMobile City, please share status for my order: ${searchedQuery}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  Check on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setLookupInput("");
                    setSearchedQuery("");
                  }}
                  className="px-4 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 text-xs font-bold"
                >
                  Show All Orders
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="text-sm font-bold text-zinc-500">No orders placed yet.</p>
              <Link
                href="/shop"
                className="inline-block px-5 py-2.5 rounded-[4px] bg-yellow-400 text-black font-black text-xs"
              >
                Start Shopping
              </Link>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {displayedOrders.map((order) => (
            <div
              key={order.id}
              className="p-5 rounded-[4px] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-3"
            >
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <span className="text-sm font-black text-black dark:text-white">
                    {order.id}
                  </span>
                  <span className="text-xs text-zinc-500 ml-2">{order.date}</span>
                  {order.paymentMethod && (
                    <span className="text-[10px] font-bold text-zinc-500 ml-2">
                      · {order.paymentMethod}
                    </span>
                  )}
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-yellow-400 text-black text-xs font-black">
                  <Truck className="w-3.5 h-3.5" />
                  {order.status}
                </span>
              </div>

              <div className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1">
                {order.items.map((it, idx) => (
                  <p key={idx}>
                    {it.qty}× {it.title} ({it.model})
                  </p>
                ))}
                {order.store && (
                  <p className="text-[11px] font-semibold text-yellow-600 dark:text-yellow-400">
                    Store Pickup: {order.store}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between flex-wrap gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800 text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-black text-black dark:text-white">
                    Total Paid: ₹{order.total}
                  </span>
                  {Boolean(order.discountSaved) && (
                    <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      Saved ₹{order.discountSaved}
                    </span>
                  )}
                </div>
                <a
                  href={`https://wa.me/918586037909?text=${encodeURIComponent(
                    `Hi VMobile City, I want to check status for order ${order.id}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  Track on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function OrdersPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm">Loading orders...</div>}>
      <OrdersContent />
    </Suspense>
  );
}
