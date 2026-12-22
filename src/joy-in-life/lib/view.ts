import { MathUtils } from "three";
import { ScrollTrigger } from "./gsap";
import { scrollToY } from "./stage";
import { ui } from "./ui-store";

const TAU = Math.PI * 2;
const AUTO_SPEED = 0.7;

/** Putaran gantungan oleh pengunjung. Objek biasa, dibaca tiap frame oleh Charm. */
export const view = {
  /** 0..1: seberapa penuh kendali berpindah dari scroll ke pengunjung. */
  on: 0,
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
  const { viewing, auto } = ui.get();
  view.on = MathUtils.damp(view.on, viewing ? 1 : 0, 5, dt);
  if (view.dragging) return;
  if (!viewing) view.aim = nearest(0); // kembali menghadap depan sebelum scroll mengambil alih
  if (view.aim !== null) {
    view.yaw = MathUtils.damp(view.yaw, view.aim, 6, dt);
    view.speed = 0;
    if (Math.abs(view.yaw - view.aim) < 0.001) view.aim = null;
  } else {
    view.speed = MathUtils.damp(view.speed, viewing && auto ? AUTO_SPEED : 0, 3, dt);
    view.yaw += view.speed * dt;
  }
  if (view.aim !== null || auto) view.pitch = MathUtils.damp(view.pitch, 0, 2.5, dt);
}

/** Pilih gantungan lalu bawa pengunjung ke bagian "putar". */
export function openViewer(index: number) {
  ui.set({ chosen: index, hovered: null });
  const st = ScrollTrigger.getById("viewer");
  if (st) scrollToY(st.start + (st.end - st.start) * 0.4);
}
