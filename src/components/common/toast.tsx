"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";

export function CartToast() {
  const items = useCartStore((s) => s.items);
  const [visible, setVisible] = useState(false);
  const prevCountRef = useRef(0);

  const totalQty = items.reduce((acc, i) => acc + i.quantity, 0);

  useEffect(() => {
    if (totalQty > prevCountRef.current) {
      setVisible(true);
      prevCountRef.current = totalQty;
      const timer = setTimeout(() => setVisible(false), 2500);
      return () => clearTimeout(timer);
    }
    prevCountRef.current = totalQty;
  }, [totalQty]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-20 md:bottom-6 right-4 z-50 flex items-center gap-2.5 px-4 py-3 rounded-[4px] bg-black text-white border border-yellow-400 shadow-2xl animate-fade-up"
    >
      <CheckCircle2 className="w-4 h-4 text-yellow-400 shrink-0" aria-hidden="true" />
      <span className="text-xs font-black">Added to Bag!</span>
    </div>
  );
}
