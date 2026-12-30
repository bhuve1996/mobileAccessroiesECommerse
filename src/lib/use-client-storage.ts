"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};
const snapshotCache = new Map<string, { raw: string | null | undefined; value: unknown }>();

/** Returns true only after client hydration without calling setState in useEffect. */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

/** Reads and caches parsed JSON from localStorage with referential stability. */
export function readCachedLocalStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    const cached = snapshotCache.get(key);
    if (cached && cached.raw === raw) {
      return cached.value as T;
    }
    const parsed = raw ? (JSON.parse(raw) as T) : fallback;
    snapshotCache.set(key, { raw, value: parsed });
    return parsed;
  } catch {
    return fallback;
  }
}

/** Writes JSON to localStorage and notifies subscribers on the same tab. */
export function writeLocalStorageJson<T>(key: string, eventName: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(value);
    localStorage.setItem(key, raw);
    snapshotCache.set(key, { raw, value });
    window.dispatchEvent(new Event(eventName));
  } catch {
    // ignore storage errors
  }
}

/** Subscribes a React component to a localStorage JSON value via useSyncExternalStore. */
export function useSyncedLocalStorage<T>(key: string, eventName: string, fallback: T): T {
  return useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined") return () => {};
      window.addEventListener(eventName, onStoreChange);
      window.addEventListener("storage", onStoreChange);
      return () => {
        window.removeEventListener(eventName, onStoreChange);
        window.removeEventListener("storage", onStoreChange);
      };
    },
    () => readCachedLocalStorage<T>(key, fallback),
    () => fallback
  );
}
