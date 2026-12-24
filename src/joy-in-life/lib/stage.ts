import type Lenis from "lenis";

/**
 * "Panggung" bersama: GSAP menulis nilainya saat halaman digulir, adegan 3D membacanya
 * tiap frame. Sengaja objek biasa (bukan state React) supaya tidak ada render ulang saat scroll.
 */
export const createStage = () => ({
  camera: { x: 0, y: 0.3, z: 10 },
  target: { x: 0, y: 0.3, z: 0 },
  product: { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, scale: 1 },
  /** 0 = satu gantungan, 1 = semua gantungan menyebar dan mengorbit. */
  spread: 0,
  /** 0..1: semua gantungan melayang berjajar di belakang kartu ulasan. */
  wall: 0,
  light: { x: 3, key: 1, accent: 0.4 },
  shadow: 0,
});

export type Stage = ReturnType<typeof createStage>;
export const stage: Stage = createStage();

/** Nilai langsung dari input pengguna, juga dibaca tiap frame. */
export const input = { scrollVelocity: 0 };

export const scroller: { lenis: Lenis | null } = { lenis: null };

/** Langsung ke posisi itu tanpa animasi. */
export function jumpTo(y: number) {
  scroller.lenis?.resize();
  if (scroller.lenis) scroller.lenis.scrollTo(y, { immediate: true, force: true });
  else window.scrollTo({ top: y, behavior: "instant" });
}

export function scrollToY(y: number, onComplete?: () => void) {
  if (scroller.lenis) scroller.lenis.scrollTo(y, { duration: 1.6, onComplete });
  else {
    window.scrollTo(0, y);
    onComplete?.();
  }
}
