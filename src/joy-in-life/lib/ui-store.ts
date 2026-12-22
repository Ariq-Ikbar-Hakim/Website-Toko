import { useSyncExternalStore } from "react";

type UiState = {
  /** Galeri 3D sedang terbuka (produk sudah menyebar) sehingga bisa disentuh. */
  galleryOpen: boolean;
  hovered: number | null;
  selected: number | null;
  /** Semua model dimuat hanya setelah pengunjung mulai menggulir. */
  loadAll: boolean;
};

const initial: UiState = { galleryOpen: false, hovered: null, selected: null, loadAll: false };
let state = initial;
const listeners = new Set<() => void>();

export const ui = {
  get: () => state,
  set(patch: Partial<UiState>) {
    if ((Object.keys(patch) as (keyof UiState)[]).every((k) => state[k] === patch[k])) return;
    state = { ...state, ...patch };
    listeners.forEach((l) => l());
  },
  reset() { ui.set(initial); },
};

const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

export function useUi<T>(select: (s: UiState) => T): T {
  return useSyncExternalStore(subscribe, () => select(state), () => select(initial));
}
