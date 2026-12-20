import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-zinc-500 mb-4 flex-wrap">
      <Link href="/" className="hover:underline hover:text-zinc-950 dark:hover:text-white transition-colors">
        Home
      </Link>
      {items.map((item, idx) => (
        <span key={idx} className="inline-flex items-center gap-1.5">
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          {item.href ? (
            <Link href={item.href} className="hover:underline hover:text-zinc-950 dark:hover:text-white transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-black dark:text-white font-semibold truncate max-w-[220px] sm:max-w-md">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
