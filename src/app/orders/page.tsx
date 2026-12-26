"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Package, CheckCircle2, MessageCircle } from "lucide-react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/common/breadcrumbs";

interface OrderRecord {
  id: string;
  date: string;
  total: number;
  status: string;
  deliveryMode: string;
  store?: string | null;
  items: { title: string; qty: number; model: string }[];
}

function OrdersContent() {
  const searchParams = useSearchParams();
  const newOrderId = searchParams.get("new");
  const [orders, setOrders] = useState<OrderRecord[]>([]);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("sastacover_orders") || "[]");
      setOrders(stored);
    } catch {
      setOrders([]);
    }
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 py-5">
      <Breadcrumbs items={[{ label: "Orders" }]} />
      <h1 className="text-2xl font-black text-black dark:text-white mb-2">
        Your Orders
      </h1>
      <p className="text-xs sm:text-sm text-zinc-500 mb-6">
        Track your prepaid orders &amp; store pickups. Updates are also sent on WhatsApp &amp; Gmail.
      </p>

      {newOrderId && (
        <div className="mb-6 p-4 rounded-[4px] bg-emerald-500/15 border border-emerald-500/40 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
          <div className="text-xs sm:text-sm font-bold text-black dark:text-white">
            Order <span className="font-black">{newOrderId}</span> confirmed! Confirmation sent to your WhatsApp &amp; Gmail.
          </div>
        </div>
      )}

      {orders.length === 0 ? (
        <div className="p-10 text-center bg-zinc-50 dark:bg-zinc-900 rounded-[4px] border border-zinc-200 dark:border-zinc-800 space-y-3">
          <Package className="w-8 h-8 text-zinc-400 mx-auto" />
          <p className="text-sm font-bold text-zinc-500">No orders placed yet.</p>
          <Link
            href="/shop"
            className="inline-block px-5 py-2.5 rounded-[4px] bg-yellow-400 text-black font-black text-xs"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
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
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-yellow-400 text-black text-xs font-black">
                  {order.status}
                </span>
              </div>

              <div className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1">
                {order.items.map((it, idx) => (
                  <p key={idx}>
                    {it.qty}× {it.title} ({it.model})
                  </p>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-zinc-800 text-xs">
                <span className="font-black text-black dark:text-white">
                  Total Paid: ₹{order.total}
                </span>
                <a
                  href={`https://wa.me/919876543210?text=${encodeURIComponent(
                    `Hi SastaCover, I want to check status for order ${order.id}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-emerald-600 font-bold hover:underline"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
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
