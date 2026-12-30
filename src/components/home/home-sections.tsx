"use client";

import { useStorefrontConfig, useStorefrontProducts } from "@/lib/storefront-config";
import { ProductSlider } from "@/components/home/product-slider";
import { PromoTiles } from "@/components/home/promo-tiles";

export function HomeProductSections() {
  const config = useStorefrontConfig();
  const products = useStorefrontProducts();

  const getSection = (id: "latest" | "bestsellers" | "deal" | "flash") => {
    const sec = config.sections.find((s) => s.id === id) || config.sections[0];
    const prods = products.filter((p) => sec.productIds.includes(p.id));
    return {
      ...sec,
      enabled: sec.enabled !== false,
      products: prods.length > 0 ? prods : products.slice(0, 5),
    };
  };

  const latest = getSection("latest");
  const bestsellers = getSection("bestsellers");
  const deal = getSection("deal");
  const flash = getSection("flash");

  return (
    <>
      {latest.enabled && (
        <ProductSlider
          title={latest.title}
          badge={latest.badge}
          iconName="sparkles"
          products={latest.products}
          viewAllHref="/shop"
        />
      )}

      <PromoTiles />

      {bestsellers.enabled && (
        <ProductSlider
          title={bestsellers.title}
          badge={bestsellers.badge}
          iconName="flame"
          products={bestsellers.products}
          viewAllHref="/shop?category=cases-covers"
        />
      )}

      {deal.enabled && (
        <ProductSlider
          title={deal.title}
          badge={deal.badge}
          iconName="tag"
          products={deal.products}
          viewAllHref="/shop"
        />
      )}

      {flash.enabled && (
        <ProductSlider
          title={flash.title}
          badge={flash.badge}
          iconName="zap"
          products={flash.products}
          viewAllHref="/shop"
          showCountdown={flash.showCountdown !== false}
        />
      )}
    </>
  );
}
