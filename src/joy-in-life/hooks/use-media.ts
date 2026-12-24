import { useCallback, useSyncExternalStore } from "react";

export function useMedia(query: string, serverValue = false) {
  const subscribe = useCallback((cb: () => void) => {
    const m = window.matchMedia(query);
    m.addEventListener("change", cb);
    return () => m.removeEventListener("change", cb);
  }, [query]);
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => serverValue);
}

export const useReducedMotion = () => useMedia("(prefers-reduced-motion: reduce)");
/** HP dan tablet kecil: susunan sederhana tanpa adegan yang mengikuti guliran. Sama dengan batas `lg` di Tailwind. */
export const useCompact = () => useMedia("(max-width: 1023px)");
/** Layar tegak (HP dan tablet berdiri) memakai komposisi kamera sendiri. */
export const useTall = () => useMedia("(max-aspect-ratio: 1/1)");
