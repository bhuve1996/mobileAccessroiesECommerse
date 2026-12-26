import { TopPromoBanner } from "@/components/home/top-promo-banner";
import { HeroBanner } from "@/components/home/hero-banner";
import { DeviceSelector } from "@/components/home/device-selector";
import { CategoryGrid } from "@/components/home/category-grid";
import { ProductSlider } from "@/components/home/product-slider";
import { ReviewsCarousel } from "@/components/home/reviews-carousel";
import { BlogInstagramTabs } from "@/components/home/blog-instagram-tabs";
import { PincodeChecker } from "@/components/home/pincode-checker";
import { PRODUCTS } from "@/data/mock-data";

export default function Home() {
  const bestSellers = PRODUCTS.filter(
    (p) =>
      p.section === "bestseller" ||
      p.title.toLowerCase().includes("magsafe") ||
      p.title.toLowerCase().includes("anti-yellowing")
  );
  const latestProducts = PRODUCTS.filter(
    (p) => p.section === "latest" || p.tag === "New" || p.tag === "Latest" || p.tag === "Trending"
  );
  const dealOfDay = PRODUCTS.filter(
    (p) => p.section === "deal" || p.discountPercent >= 60
  );
  const flashSale = [...PRODUCTS].sort((a, b) => b.discountPercent - a.discountPercent);

  return (
    <div className="pb-8">
      {/* Task 1.3 & 1.10: Auto-scrolling promotional banner at top */}
      <TopPromoBanner />

      {/* Task 1.3 & 2.1: 9-slide horizontal auto hero slider + promo tiles */}
      <HeroBanner />

      {/* Task 1.5 & 2.2: Shop by Brand (auto-scrolling + search + direct brand pages) */}
      <DeviceSelector />

      {/* Task 1.6 & 2.3: Shop by Category (12 categories auto-scrolling slider) */}
      <CategoryGrid />

      {/* Task 1.7: Latest Arrivals / Trending immediately after Shop by Category */}
      <ProductSlider
        title="Latest Arrivals & Trending"
        subtitle="Fresh drops for iPhone, Samsung, OnePlus & Nothing"
        badge="New & Trending"
        iconName="sparkles"
        products={latestProducts}
        viewAllHref="/shop"
      />

      {/* Task 1.4: Best Sellers (MagSafe & Anti-Yellowing optimized, compact slider) */}
      <ProductSlider
        title="Best Sellers"
        subtitle="MagSafe & Anti-Yellowing favorites"
        badge="MagSafe Pick"
        iconName="flame"
        products={bestSellers}
        viewAllHref="/shop?category=cases-covers"
      />

      {/* Task 1.9: Deal of the Day */}
      <ProductSlider
        title="Deal of the Day"
        subtitle="Handpicked daily price drops"
        badge="Up to 64% OFF"
        iconName="tag"
        products={dealOfDay}
        viewAllHref="/shop"
      />

      {/* Task 1.9: Flash Sale with countdown */}
      <ProductSlider
        title="Flash Sale"
        badge="Limited Time"
        iconName="zap"
        products={flashSale}
        viewAllHref="/shop"
        showCountdown
      />

      {/* Task 4.3: Compact Reviews */}
      <ReviewsCarousel />

      {/* Task 5.1: Combined Blog & Instagram Tabs */}
      <BlogInstagramTabs />

      {/* Compact Express PIN Code Checker */}
      <PincodeChecker />
    </div>
  );
}
