"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Camera,
  BookOpen,
  ExternalLink,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { InstagramIcon, YouTubeIcon } from "@/components/common/social-icons";
import { INSTAGRAM_POSTS, BLOG_POSTS } from "@/data/mock-data";

export function BlogInstagramTabs() {
  const [activeTab, setActiveTab] = useState<"instagram" | "blog">("instagram");
  const scrollRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    scrollRef.current?.scrollTo({ left: 0 });
  }, [activeTab]);

  useEffect(() => {
    if (paused) return;
    const el = scrollRef.current;
    if (!el) return;
    const step = activeTab === "instagram" ? 240 : 320;
    const timer = setInterval(() => {
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    }, 6800);
    return () => clearInterval(timer);
  }, [paused, activeTab]);

  const scrollBy = (delta: number) => {
    scrollRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section
      className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 py-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setTimeout(() => setPaused(false), 2000)}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <div
          role="tablist"
          aria-label="Community and guides tabs"
          className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-900 p-0.5 sm:p-1 rounded-[4px] border border-zinc-200 dark:border-zinc-800 shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "instagram"}
            onClick={() => setActiveTab("instagram")}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-[4px] text-[11px] sm:text-xs font-black whitespace-nowrap transition-colors ${
              activeTab === "instagram"
                ? "bg-yellow-400 text-black shadow-xs"
                : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
            }`}
          >
            <Camera className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Instagram</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "blog"}
            onClick={() => setActiveTab("blog")}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-[4px] text-[11px] sm:text-xs font-black whitespace-nowrap transition-colors ${
              activeTab === "blog"
                ? "bg-yellow-400 text-black shadow-xs"
                : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Blog &amp; Guides</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => scrollBy(-280)}
            aria-label="Scroll items left"
            className="hidden sm:flex w-7 h-7 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-yellow-400 hover:bg-yellow-400 hover:text-black items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => scrollBy(280)}
            aria-label="Scroll items right"
            className="hidden sm:flex w-7 h-7 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-yellow-400 hover:bg-yellow-400 hover:text-black items-center justify-center transition-colors"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          {activeTab === "instagram" ? (
            <div className="flex items-center gap-1.5">
              <a
                href="https://www.instagram.com/vmobilecity?jplx=MXJvc2ZxcmJmNzIxaw=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow VMobile City on Instagram"
                className="inline-flex items-center gap-1.5 h-8 px-2.5 sm:px-3 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 hover:border-yellow-400 text-zinc-900 dark:text-zinc-100 text-[11px] sm:text-xs font-bold whitespace-nowrap transition-colors"
              >
                <InstagramIcon className="w-4 h-4 shrink-0" />
                <span className="sm:hidden">Follow</span>
                <span className="hidden sm:inline">Follow @vmobilecity</span>
              </a>
              <a
                href="https://youtube.com/@vmobilecity?si=jMd3KIYwaObf4e7C"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subscribe to VMobile City on YouTube"
                className="inline-flex items-center gap-1.5 h-8 px-2.5 sm:px-3 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 hover:border-red-500 text-zinc-900 dark:text-zinc-100 text-[11px] sm:text-xs font-bold whitespace-nowrap transition-colors"
              >
                <YouTubeIcon className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">YouTube</span>
              </a>
            </div>
          ) : (
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 hover:border-yellow-400 text-[11px] sm:text-xs font-black text-black dark:text-yellow-400 whitespace-nowrap transition-colors"
            >
              <span className="sm:hidden">View All</span>
              <span className="hidden sm:inline">View All Guides</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Horizontal Auto-Scrolling Slider Track (Mobile & Desktop) */}
      <div className="relative group/slider">
        <button
          type="button"
          onClick={() => scrollBy(-280)}
          aria-label="Previous"
          className="hidden md:flex absolute -left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-[4px] bg-black/80 hover:bg-yellow-400 text-white hover:text-black border border-zinc-700 items-center justify-center z-20 shadow-lg opacity-85 hover:opacity-100 transition-all"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div
          key={activeTab}
          ref={scrollRef}
          className="flex gap-2.5 sm:gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-none touch-auto pb-1 animate-fade-up"
        >
          {activeTab === "instagram"
            ? INSTAGRAM_POSTS.map((post) => (
                <a
                  key={post.id}
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group shrink-0 w-[47%] sm:w-[31%] md:w-[24%] lg:w-[19.2%] snap-start relative aspect-square rounded-[4px] overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 transition-colors"
                >
                  <Image
                    src={post.image}
                    alt={post.caption}
                    fill
                    sizes="(max-width: 768px) 50vw, 20vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity p-2.5 flex flex-col justify-end">
                    <p className="text-[10px] sm:text-[11px] text-white font-semibold line-clamp-2">
                      {post.caption}
                    </p>
                    <span className="text-[9.5px] sm:text-[10px] text-yellow-400 font-bold flex items-center gap-1 mt-0.5 sm:mt-1">
                      View Post <ExternalLink className="w-3 h-3" />
                    </span>
                  </div>
                </a>
              ))
            : BLOG_POSTS.map((blog) => (
                <Link
                  key={blog.id}
                  href={`/blog/${blog.id}`}
                  className="group shrink-0 w-[78%] sm:w-[48%] lg:w-[32.5%] snap-start rounded-[4px] overflow-hidden bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/9] w-full bg-zinc-100 dark:bg-zinc-900 overflow-hidden">
                      <Image
                        src={blog.image}
                        alt={blog.title}
                        fill
                        sizes="(max-width: 768px) 78vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-3.5 space-y-1.5">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-yellow-600 dark:text-yellow-400 uppercase tracking-wider">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{blog.date}</span>
                        <span>·</span>
                        <span>{blog.readTime}</span>
                      </div>
                      <h3 className="text-sm font-black text-black dark:text-white group-hover:text-yellow-500 transition-colors line-clamp-2">
                        {blog.title}
                      </h3>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2">
                        {blog.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-3.5 pb-3.5">
                    <span className="text-[11px] font-black text-black dark:text-yellow-400 inline-flex items-center gap-1">
                      Read Guide{" "}
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
        </div>

        <button
          type="button"
          onClick={() => scrollBy(280)}
          aria-label="Next"
          className="hidden md:flex absolute -right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-[4px] bg-black/80 hover:bg-yellow-400 text-white hover:text-black border border-zinc-700 items-center justify-center z-20 shadow-lg opacity-85 hover:opacity-100 transition-all"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
