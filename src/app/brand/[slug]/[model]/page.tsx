"use client";

import { Suspense } from "react";
import { useParams } from "next/navigation";
import { CatalogBrowser } from "@/components/shop/catalog-browser";
import { resolveBrand, resolveModelFromSlug } from "@/lib/catalog-helpers";

function BrandModelProductsContent() {
  const params = useParams<{ slug: string; model: string }>();
  const brand = resolveBrand(params?.slug || "apple");
  const resolvedModel = resolveModelFromSlug(brand, params?.model || "all");

  return <CatalogBrowser lockedBrand={brand} lockedModel={resolvedModel} />;
}

export default function BrandModelProductsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm">Loading model products...</div>}>
      <BrandModelProductsContent />
    </Suspense>
  );
}
