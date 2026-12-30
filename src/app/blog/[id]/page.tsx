export const instant = false;

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, BookOpen, CheckCircle2, ShieldCheck } from "lucide-react";
import { BLOG_POSTS } from "@/data/mock-data";
import { Breadcrumbs } from "@/components/common/breadcrumbs";

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const blog = BLOG_POSTS.find((b) => b.id === id) || BLOG_POSTS[0];

  return (
    <article className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 py-5 space-y-4">
      <Breadcrumbs items={[{ label: "Journal", href: "/blog" }, { label: blog.title }]} />
      <div className="max-w-4xl space-y-4">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-yellow-400"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Journal
      </Link>

      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold text-yellow-500 uppercase tracking-wider">
          <BookOpen className="w-4 h-4" />
          <span>{blog.date}</span>
          <span>·</span>
          <span>{blog.readTime}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-black dark:text-white leading-tight">
          {blog.title}
        </h1>
      </div>

      <div className="relative h-48 sm:h-64 w-full rounded-[4px] overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          sizes="(max-width: 768px) 100vw, 896px"
          className="object-cover"
          priority
        />
      </div>

      <div className="p-6 sm:p-8 rounded-[4px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-5 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
        <p className="text-base font-bold text-black dark:text-white">{blog.excerpt}</p>

        <h2 className="text-lg font-black text-black dark:text-white pt-2">
          1. Why Material Quality Matters
        </h2>
        <p>
          Cheap clear cases turn yellow within weeks because of UV exposure, hand oils, and heat from fast charging. Our Anti-Yellowing series combines a rigid polycarbonate (PC) backplate with German Bayer TPU bumpers so your phone&apos;s original finish stays crystal clear.
        </p>

        <h2 className="text-lg font-black text-black dark:text-white pt-2">
          2. Key Features to Look For
        </h2>
        <ul className="space-y-2">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" />
            <span><strong>Raised 1.5mm Camera &amp; Screen Lip:</strong> Keeps lenses and display off flat surfaces.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" />
            <span><strong>N52 MagSafe Ring:</strong> Strong magnetic lock for 15W wireless chargers and car mounts.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" />
            <span><strong>9H Edge-to-Edge Screenguard:</strong> Zero-bubble installation with oleophobic anti-fingerprint coating.</span>
          </li>
        </ul>

        <div className="p-4 rounded-[4px] bg-yellow-400/15 border border-yellow-400/40 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
          <p className="text-xs font-semibold text-black dark:text-zinc-200">
            <strong>Pro Tip:</strong> Bundle 2 cases for 10% OFF or 3+ cases for 15% OFF automatically in your cart, plus Free Pan-India Shipping on orders ₹500+.
          </p>
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            href="/shop"
            className="inline-block px-5 py-2.5 rounded-[4px] bg-yellow-400 hover:bg-yellow-300 text-black font-black text-xs transition-colors"
          >
            Shop Recommended Gear →
          </Link>
          <Link
            href="/design-your-case"
            className="inline-block px-5 py-2.5 rounded-[4px] bg-black dark:bg-zinc-900 border border-zinc-700 text-white font-black text-xs transition-colors"
          >
            Design Your Own Case
          </Link>
        </div>
      </div>
      </div>
    </article>
  );
}
