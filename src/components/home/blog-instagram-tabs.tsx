"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Camera, BookOpen, ExternalLink, ArrowRight } from "lucide-react";
import { INSTAGRAM_POSTS, BLOG_POSTS } from "@/data/mock-data";

export function BlogInstagramTabs() {
  const [activeTab, setActiveTab] = useState<"instagram" | "blog">("instagram");

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4">
      <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
        <div className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-900 p-1 rounded-[4px] border border-zinc-200 dark:border-zinc-800">
          <button
            type="button"
            onClick={() => setActiveTab("instagram")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-black transition-colors ${
              activeTab === "instagram"
                ? "bg-yellow-400 text-black"
                : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            Instagram
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("blog")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-black transition-colors ${
              activeTab === "blog"
                ? "bg-yellow-400 text-black"
                : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Blog &amp; Guides
          </button>
        </div>

        {activeTab === "instagram" ? (
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-black dark:bg-yellow-400 text-white dark:text-black text-xs font-black"
          >
            <Camera className="w-3.5 h-3.5" />
            Follow @sastacover.com
          </a>
        ) : (
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[4px] border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 text-xs font-black text-black dark:text-yellow-400"
          >
            View All Guides <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>

      {activeTab === "instagram" ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-[4px] overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
            >
              <Image
                src={post.image}
                alt={post.caption}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-2.5 flex flex-col justify-end">
                <p className="text-[11px] text-white font-semibold line-clamp-2">
                  {post.caption}
                </p>
                <span className="text-[10px] text-yellow-400 font-bold flex items-center gap-1 mt-1">
                  View Post <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {BLOG_POSTS.map((blog) => (
            <Link
              key={blog.id}
              href={`/blog/${blog.id}`}
              className="group p-4 rounded-[4px] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 transition-colors flex flex-col justify-between gap-2"
            >
              <div>
                <div className="flex items-center gap-2 text-[10px] font-bold text-yellow-600 dark:text-yellow-400 uppercase tracking-wider mb-1">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{blog.date}</span>
                  <span>·</span>
                  <span>{blog.readTime}</span>
                </div>
                <h3 className="text-sm font-black text-black dark:text-white group-hover:text-yellow-500 transition-colors">
                  {blog.title}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 line-clamp-2">
                  {blog.excerpt}
                </p>
              </div>
              <span className="text-[11px] font-black text-black dark:text-yellow-400 inline-flex items-center gap-1">
                Read Guide <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
