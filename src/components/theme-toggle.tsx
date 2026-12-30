"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { useIsClient } from "@/lib/use-client-storage";

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const mounted = useIsClient();

  if (!mounted) {
    return (
      <button
        aria-label="Toggle theme"
        className="w-9 h-9 rounded-[4px] flex items-center justify-center border border-zinc-800 text-zinc-400 transition-colors"
      >
        <span className="w-4 h-4" />
      </button>
    );
  }

  const isDark = theme === "dark" || (theme === "system" && resolvedTheme === "dark");

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle theme"
      className="w-9 h-9 rounded-[4px] flex items-center justify-center border border-zinc-800 hover:bg-zinc-900 text-zinc-200 transition-colors"
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-yellow-400" />
      ) : (
        <Moon className="w-4 h-4 text-yellow-400" />
      )}
    </button>
  );
}
