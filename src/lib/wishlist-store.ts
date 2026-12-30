"use client";

import {
  readCachedLocalStorage,
  useSyncedLocalStorage,
  writeLocalStorageJson,
} from "@/lib/use-client-storage";

const WISHLIST_KEY = "vmobilecity_wishlist";
const WISHLIST_EVENT = "vmobilecity-wishlist-updated";
const EMPTY_IDS: string[] = [];

export function toggleWishlistId(productId: string): boolean {
  const current = readCachedLocalStorage<string[]>(WISHLIST_KEY, EMPTY_IDS);
  const exists = current.includes(productId);
  const next = exists ? current.filter((id) => id !== productId) : [productId, ...current];
  writeLocalStorageJson(WISHLIST_KEY, WISHLIST_EVENT, next);
  return !exists;
}

export function clearWishlistIds(): void {
  writeLocalStorageJson<string[]>(WISHLIST_KEY, WISHLIST_EVENT, []);
}

export function useWishlist() {
  const savedIds = useSyncedLocalStorage<string[]>(WISHLIST_KEY, WISHLIST_EVENT, EMPTY_IDS);
  return {
    savedIds,
    count: savedIds.length,
    isSaved: (id: string) => savedIds.includes(id),
    toggleWishlist: toggleWishlistId,
    clearWishlist: clearWishlistIds,
  };
}
