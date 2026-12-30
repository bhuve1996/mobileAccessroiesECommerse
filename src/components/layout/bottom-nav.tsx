"use client";

import Link from "next/link";
import { Home, Grid, Palette, Package, ShoppingBag } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCartStore } from "@/lib/cart-store";
import { useIsClient } from "@/lib/use-client-storage";

export function BottomNav() {
  const pathname = usePathname();
  const isClient = useIsClient();
  const totalItems = useCartStore((s) => s.totalItems);
  const openCart = useCartStore((s) => s.openCart);
  const itemsCount = isClient ? totalItems() : 0;

  const navItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Shop", href: "/shop", icon: Grid },
    { label: "Custom", href: "/design-your-case", icon: Palette },
    { label: "Orders", href: "/orders", icon: Package },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0a0a0a]/95 text-zinc-200 backdrop-blur border-t border-zinc-800 pb-safe shadow-lg">
      <div className="grid grid-cols-5 h-14 items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 transition-colors ${
                isActive
                  ? "text-yellow-400 font-black"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4 mb-0.5" />
              <span className="text-[10px] tracking-tight">{item.label}</span>
            </Link>
          );
        })}

        {/* Cart Trigger in Mobile Bottom Bar */}
        <button
          onClick={() => openCart()}
          className="flex flex-col items-center justify-center py-1 relative text-zinc-400 hover:text-white"
        >
          <div className="relative">
            <ShoppingBag className="w-4 h-4 mb-0.5" />
            {itemsCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-yellow-400 text-black text-[9px] font-black w-4 h-4 rounded-[4px] flex items-center justify-center">
                {itemsCount}
              </span>
            )}
          </div>
          <span className="text-[10px] tracking-tight">Cart</span>
        </button>
      </div>
    </nav>
  );
}
