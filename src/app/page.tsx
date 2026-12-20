import { HomepageBanner } from "@/components/home/homepage-banner";
import { HeroBanner } from "@/components/home/hero-banner";
import { DeviceSelector } from "@/components/home/device-selector";
import { CategoryGrid } from "@/components/home/category-grid";
import { Showcase3D } from "@/components/home/showcase-3d";
import { TabbedProducts } from "@/components/home/tabbed-products";
import { CustomCoversBanner } from "@/components/home/custom-covers-banner";
import { ReviewsCarousel } from "@/components/home/reviews-carousel";
import { InstagramBlogSection } from "@/components/home/instagram-blog";
import { BlogSection } from "@/components/home/blog-section";
import { PincodeChecker } from "@/components/home/pincode-checker";
import { ShieldCheck, Truck, Zap, Store } from "lucide-react";

export default function Home() {
  return (
    <div className="pb-12">
      <HomepageBanner />
      <HeroBanner />

      {/* Brand Value Strip */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pb-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800 text-xs font-bold text-zinc-900 dark:text-zinc-100">
            <Truck className="w-4 h-4 text-yellow-500 shrink-0" />
            <span>Free Shipping ₹500+</span>
          </div>
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800 text-xs font-bold text-zinc-900 dark:text-zinc-100">
            <Zap className="w-4 h-4 text-yellow-500 shrink-0" />
            <span>24h Express Dispatch</span>
          </div>
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800 text-xs font-bold text-zinc-900 dark:text-zinc-100">
            <ShieldCheck className="w-4 h-4 text-yellow-500 shrink-0" />
            <span>100% Prepaid Secure</span>
          </div>
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800 text-xs font-bold text-zinc-900 dark:text-zinc-100">
            <Store className="w-4 h-4 text-yellow-500 shrink-0" />
            <span>Multi-Store Pickup</span>
          </div>
        </div>
      </section>

      <DeviceSelector />
      <CategoryGrid />
      <Showcase3D />
      <TabbedProducts />

      <div className="bg-zinc-50/70 dark:bg-zinc-950/60 border-y border-zinc-200/70 dark:border-zinc-800/70">
        <CustomCoversBanner />
      </div>

      <ReviewsCarousel />

      <div className="bg-zinc-50/70 dark:bg-zinc-950/60 border-t border-zinc-200/70 dark:border-zinc-800/70">
        <InstagramBlogSection />
      </div>

      <BlogSection />

      <PincodeChecker />
    </div>
  );
}
