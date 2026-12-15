"use client";

import { useCallback, useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("tf-storage-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("tf-storage-change", callback);
  };
}

export function useStoredValue(key: string): string | null {
  const getSnapshot = useCallback(() => window.localStorage.getItem(key), [key]);
  const getServerSnapshot = useCallback(() => null, []);
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function notifyStorageChange() {
  window.dispatchEvent(new Event("tf-storage-change"));
}
