"use client";

import { Suspense } from "react";
import { CatalogBrowser } from "@/components/shop/catalog-browser";

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm">Loading shop...</div>}>
      <CatalogBrowser />
    </Suspense>
  );
}
