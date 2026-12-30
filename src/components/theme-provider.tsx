"use client";

import * as React from "react";

type Theme = "light" | "dark" | "system";

interface ThemeContextValue {
  theme: Theme;
  resolvedTheme: "light" | "dark";
  setTheme: (theme: Theme) => void;
}

const ThemeContext = React.createContext<ThemeContextValue>({
  theme: "system",
  resolvedTheme: "light",
  setTheme: () => {},
});

const THEME_KEY = "vmobilecity_theme";
const THEME_EVENT = "vmobilecity-theme-updated";

export function useTheme() {
  return React.useContext(ThemeContext);
}

export function ThemeProvider({
  children,
  defaultTheme = "system",
}: {
  children: React.ReactNode;
  attribute?: string;
  defaultTheme?: Theme;
  enableSystem?: boolean;
  disableTransitionOnChange?: boolean;
}) {
  const subscribeTheme = React.useCallback((cb: () => void) => {
    window.addEventListener(THEME_EVENT, cb);
    window.addEventListener("storage", cb);
    return () => {
      window.removeEventListener(THEME_EVENT, cb);
      window.removeEventListener("storage", cb);
    };
  }, []);

  const theme = React.useSyncExternalStore<Theme>(
    subscribeTheme,
    () => {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === "light" || saved === "dark" ? saved : defaultTheme;
    },
    () => defaultTheme
  );

  const subscribeMedia = React.useCallback((cb: () => void) => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
  }, []);

  const systemDark = React.useSyncExternalStore(
    subscribeMedia,
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
    () => defaultTheme === "dark"
  );

  const resolvedTheme: "light" | "dark" =
    theme === "dark" || (theme === "system" && systemDark) ? "dark" : "light";

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", resolvedTheme === "dark");
  }, [resolvedTheme]);

  const setTheme = React.useCallback((next: Theme) => {
    localStorage.setItem(THEME_KEY, next);
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
