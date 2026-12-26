import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/mock-data";
import { Breadcrumbs } from "@/components/common/breadcrumbs";

export default function BlogPage() {
  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 py-5">
      <Breadcrumbs items={[{ label: "Journal & Guides" }]} />
      <div className="mb-6">
        <span className="text-[10px] font-black uppercase tracking-widest text-yellow-500">
          SastaCover Journal
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-black dark:text-white mt-1">
          Guides &amp; Reviews
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 mt-1">
          Tips on phone protection, MagSafe cases, and choosing the right screenguard.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {BLOG_POSTS.map((blog) => (
          <Link
            key={blog.id}
            href={`/blog/${blog.id}`}
            className="group p-6 rounded-[4px] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 transition-colors flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2 text-[11px] font-bold text-yellow-600 dark:text-yellow-400 uppercase tracking-wider mb-2">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{blog.date}</span>
                <span>·</span>
                <span>{blog.readTime}</span>
              </div>
              <h2 className="text-lg font-black text-black dark:text-white group-hover:text-yellow-500 transition-colors">
                {blog.title}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed">
                {blog.excerpt}
              </p>
            </div>
            <span className="text-xs font-black text-black dark:text-yellow-400 inline-flex items-center gap-1">
              Read Full Guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
