import Image from "next/image";
import { Camera, ExternalLink } from "lucide-react";
import { INSTAGRAM_POSTS } from "@/data/mock-data";

export function InstagramBlogSection() {
  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8">
      <div className="flex items-end justify-between mb-5">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-yellow-600 dark:text-yellow-400">
            Community
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-black dark:text-white">
            @sastacover.com on Instagram
          </h2>
          <p className="text-xs text-zinc-500">Latest drops, drop tests &amp; customer setups</p>
        </div>

        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-black text-xs font-black transition-colors shadow-xs"
        >
          <Camera className="w-4 h-4" />
          Follow Us
        </a>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {INSTAGRAM_POSTS.map((post) => (
          <a
            key={post.id}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-square rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs"
          >
            <Image
              src={post.image}
              alt={post.caption}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-3 flex flex-col justify-end">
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
    </section>
  );
}
