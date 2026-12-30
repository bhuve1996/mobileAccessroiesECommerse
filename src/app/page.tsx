import { HeroBanner } from "@/components/home/hero-banner";
import { DeviceSelector } from "@/components/home/device-selector";
import { CategoryGrid } from "@/components/home/category-grid";
import { HomeProductSections } from "@/components/home/home-sections";
import { ReviewsCarousel } from "@/components/home/reviews-carousel";
import { BlogInstagramTabs } from "@/components/home/blog-instagram-tabs";

export default function Home() {
  return (
    <div className="pb-8">
      {/* 9-slide horizontal auto hero slider */}
      <HeroBanner />

      {/* Shop by Brand (auto-scrolling + search + direct brand pages) */}
      <DeviceSelector />

      {/* Shop by Category (12 categories auto-scrolling slider) */}
      <CategoryGrid />

      {/* Admin-managed Section Titles & Product Sliders + Promo Tiles */}
      <HomeProductSections />

      {/* Compact Reviews */}
      <ReviewsCarousel />

      {/* Combined Blog & Instagram Tabs */}
      <BlogInstagramTabs />
    </div>
  );
}
