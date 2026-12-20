import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/mock-data";

export function BlogSection() {
  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8">
      <div className="flex items-end justify-between mb-5">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-yellow-600 dark:text-yellow-400">
            Journal &amp; Guides
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-black dark:text-white">
            Latest from Our Blog
          </h2>
          <p className="text-xs text-zinc-500">Buying guides, case comparisons &amp; care tips</p>
        </div>

        <Link
          href="/blog"
          className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 text-xs font-black text-black dark:text-white transition-colors"
        >
          View All <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {BLOG_POSTS.map((blog) => (
          <Link
            key={blog.id}
            href={`/blog/${blog.id}`}
            className="group p-5 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 transition-colors shadow-xs flex flex-col justify-between gap-3"
          >
            <div>
              <div className="flex items-center gap-2 text-[10px] font-bold text-yellow-600 dark:text-yellow-400 uppercase tracking-wider mb-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{blog.date}</span>
                <span>·</span>
                <span>{blog.readTime}</span>
              </div>
              <h3 className="text-base font-black text-black dark:text-white leading-snug group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">
                {blog.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1.5 line-clamp-2">
                {blog.excerpt}
              </p>
            </div>
            <span className="text-xs font-black text-black dark:text-yellow-400 inline-flex items-center gap-1">
              Read Guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
