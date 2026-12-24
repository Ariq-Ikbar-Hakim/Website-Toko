import { MathUtils } from "three";
import { ui } from "./ui-store";

const TAU = Math.PI * 2;
const AUTO_SPEED = 0.7;

/** Putaran gantungan di halaman Lihat 3D. Objek biasa, dibaca tiap frame oleh ViewerScene. */
export const view = {
  yaw: 0,
  pitch: 0,
  speed: 0,
  aim: null as number | null,
  dragging: false,
};

const nearest = (base: number) => base + Math.round((view.yaw - base) / TAU) * TAU;

export function face(side: "front" | "back") {
  view.aim = nearest(side === "front" ? 0 : Math.PI);
  view.speed = 0;
  ui.set({ auto: false, side });
}

export function toggleAuto() {
  view.aim = null;
  ui.set({ auto: !ui.get().auto, side: null });
}

/** Putar langsung sebesar sudut tertentu (geseran jari, tetikus, atau tombol panah). */
export function turn(yaw: number, pitch: number) {
  view.aim = null;
  view.yaw += yaw;
  view.pitch = MathUtils.clamp(view.pitch + pitch, -0.6, 0.6);
  ui.set({ side: null });
}

export function stepView(dt: number) {
  const { auto } = ui.get();
  if (view.dragging) return;
  if (view.aim !== null) {
    view.yaw = MathUtils.damp(view.yaw, view.aim, 6, dt);
    view.speed = 0;
    if (Math.abs(view.yaw - view.aim) < 0.001) view.aim = null;
  } else {
    view.speed = MathUtils.damp(view.speed, auto ? AUTO_SPEED : 0, 3, dt);
    view.yaw += view.speed * dt;
  }
  if (view.aim !== null || auto) view.pitch = MathUtils.damp(view.pitch, 0, 2.5, dt);
}

export function resetView() {
  Object.assign(view, { yaw: 0, pitch: 0, speed: 0, aim: null, dragging: false });
}
