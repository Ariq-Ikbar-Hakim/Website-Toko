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
/** Layar tegak (HP dan tablet berdiri) memakai komposisi kamera sendiri. */
export const useTall = () => useMedia("(max-aspect-ratio: 1/1)");
