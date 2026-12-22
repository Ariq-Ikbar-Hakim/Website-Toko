import { gsap, ScrollTrigger } from "../lib/gsap";
import { createStage, stage, type Stage } from "../lib/stage";
import { ui } from "../lib/ui-store";

type Shot = {
  camera?: Partial<Stage["camera"]>;
  target?: Partial<Stage["target"]>;
  product?: Partial<Stage["product"]>;
  light?: Partial<Stage["light"]>;
  spread?: number;
  wall?: number;
  shadow?: number;
  /** Variabel CSS pada elemen akar (warna latar, tulisan, cahaya). */
  css?: Record<string, string>;
  ease?: string;
};

/**
 * Satu "babak" = satu rentang scroll. Tiap babak berisi satu atau beberapa shot kamera
 * yang dibagi rata sepanjang rentang itu.
 */
type Act = { section: string; start: string; end: string; shots: Shot[] };

const TAU = Math.PI * 2;

function opening(tall: boolean): Shot {
  return tall
    ? { camera: { x: 0, y: 0.3, z: 13 }, target: { x: 0, y: 0.3 }, product: { x: 0.15, y: 0.3, ry: -0.15 - TAU, scale: 0.92 }, light: { x: 3, key: 1, accent: 0.5 } }
    : { camera: { x: 0, y: 0.3, z: 10 }, target: { x: 0, y: 0.3 }, product: { x: 2.35, y: 0.3, ry: -0.15 - TAU, scale: 1 }, light: { x: 3, key: 1, accent: 0.5 } };
}

function acts(tall: boolean): Act[] {
  // Layar tegak: produk di atas, tulisan di bawah. Layar lebar: produk di kanan, tulisan di kiri.
  const close = tall ? { x: 0, y: 0.75 } : { x: 1.15, y: 0 };
  const z = (n: number) => (tall ? n * 1.45 : n);
  // Arahkan kamera ke bagian produk pada ketinggian `part` (0 = tengah, 2,15 = puncak ring).
  const at = (part: number) => part * 1.15 + (tall ? 0.15 : 0);
  return [
    {
      section: "#specs", start: "top bottom", end: "top top",
      shots: [{ camera: { z: z(6.2), y: 0 }, target: { y: 0 }, product: { ...close, ry: 0.5, scale: 1.15 }, light: { x: -3, accent: 0.8 } }],
    },
    {
      section: "#specs", start: "top top", end: "bottom bottom",
      shots: [
        { camera: { z: z(4.6), y: at(0.1) }, target: { y: at(0) }, product: { ry: 0.95 }, light: { x: 4, accent: 1.4 } }, // rantai logam
        { camera: { z: z(4.4), y: at(-1.1) }, target: { y: at(-1.4) }, product: { ry: TAU - 0.45 }, light: { x: -2 } }, // warna liontin utama
        { camera: { z: z(9.2), y: at(0) }, target: { y: at(0) }, product: { ry: TAU + 0.4 }, light: { x: 3 } }, // seluruh rangkaian
        { camera: { z: z(4.3), y: at(0) }, target: { y: at(-0.35) }, product: { x: tall ? -0.35 : 0.75, ry: TAU - 0.1 }, light: { x: -5, key: 1.3 } }, // butiran mutiara
        { camera: { z: z(5), y: at(1.4) }, target: { y: at(1.3) }, product: { ...close, ry: TAU + 0.35 }, light: { x: 3, key: 1.2 } }, // ring
        { camera: { z: z(4.4) } }, // tahan sebentar
      ],
    },
    {
      section: "#collection", start: "top bottom", end: "top top",
      shots: [{ camera: { z: 11, y: 0 }, target: { y: 0 }, product: { x: 0, y: 8, ry: TAU + 1.2, scale: 0.9 }, light: { x: 0, key: 1, accent: 0.4 }, ease: "power1.inOut" }],
    },
    { section: "#collection", start: "top top", end: "bottom bottom", shots: [{ product: { y: 8.2 } }] },
    {
      section: "#gallery", start: "top bottom", end: "top top",
      shots: [{ camera: { z: tall ? 15 : 11.5, y: tall ? 0 : 0.7 }, product: { x: 0, y: tall ? 0.6 : 0, ry: TAU * 2, scale: 0.9 }, light: { x: -3 }, css: { "--joy-glow": "rgba(255,92,92,.16)" }, ease: "power2.out" }],
    },
    {
      section: "#gallery", start: "top top", end: "bottom bottom",
      shots: [
        { spread: 1, light: { accent: 1.6, x: 3, key: 0.5 }, ease: "power2.inOut" },
        { light: { x: -3 } },
        { light: { x: 3 } },
      ],
    },
    {
      section: "#putar", start: "top bottom", end: "top top",
      shots: [{ spread: 0, camera: { z: tall ? 13 : 9, y: 0 }, product: { x: tall ? 0 : 1.2, y: tall ? 0.3 : 0.56, ry: TAU * 2, scale: tall ? 0.64 : 0.7 }, light: { x: 3, key: 0.7, accent: 0.4 }, css: { "--joy-glow": "rgba(255,255,255,.08)" } }],
    },
    {
      section: "#why", start: "top bottom", end: "top top",
      shots: [{ camera: { z: tall ? 14 : 9, y: 0 }, product: { x: tall ? 2.15 : 2.3, y: tall ? 1.15 : 0, ry: TAU * 2.5, scale: tall ? 0.62 : 0.95 }, light: { x: 3, key: 1, accent: 0.8 }, css: { "--joy-glow": "rgba(255,255,255,.10)" } }],
    },
    {
      section: "#why", start: "top top", end: "bottom bottom",
      shots: [{ product: { ry: TAU * 3.4, y: tall ? 0.75 : 0.1 }, light: { x: -3 } }],
    },
    {
      section: "#reviews", start: "top bottom", end: "center center",
      shots: [{ wall: 1, camera: { z: 11 }, product: { x: 0, ry: TAU * 4 }, light: { x: 0, accent: 1.2 }, css: { "--joy-glow": "rgba(255,92,92,.22)" } }],
    },
    {
      section: "#buy", start: "top bottom", end: "top top",
      shots: [{
        wall: 0, shadow: 1,
        camera: { z: tall ? 13 : 9, y: tall ? 1.4 : 1.7 }, target: { y: 0.2 },
        product: { x: tall ? 0 : 2.3, y: tall ? 1.75 : 0.3, ry: TAU * 5 - 0.15, scale: tall ? 0.8 : 0.92 },
        light: { x: 3, key: 1.15, accent: 0 },
        css: { "--joy-bg": "#ff5c5c", "--joy-fg": "#050505", "--joy-glow": "rgba(255,255,255,.34)" },
      }],
    },
  ];
}

/**
 * Satu timeline untuk seluruh cerita. Posisi waktunya = jumlah progres semua babak,
 * jadi loncat ke bagian mana pun (atau menggulir mundur) selalu memberi pose yang benar.
 */
export function createDirector(root: HTMLElement, { tall, reduced }: { tall: boolean; reduced: boolean }) {
  Object.assign(stage, createStage());
  const first = opening(tall);
  Object.assign(stage.camera, first.camera);
  Object.assign(stage.target, first.target);
  Object.assign(stage.product, first.product);
  Object.assign(stage.light, first.light);

  const tl = gsap.timeline({ paused: true });
  gsap.set(root, { "--joy-bg": "#050505", "--joy-fg": "#ffffff", "--joy-glow": "rgba(255,255,255,.13)" });

  const list = acts(tall);
  list.forEach((act, i) => {
    const duration = 1 / act.shots.length;
    act.shots.forEach((shot, n) => {
      const at = i + n * duration;
      const vars = { duration, ease: shot.ease ?? "sine.inOut" };
      if (shot.camera) tl.to(stage.camera, { ...shot.camera, ...vars }, at);
      if (shot.target) tl.to(stage.target, { ...shot.target, ...vars }, at);
      if (shot.product) tl.to(stage.product, { ...shot.product, ...vars }, at);
      if (shot.light) tl.to(stage.light, { ...shot.light, ...vars }, at);
      const { spread, wall, shadow } = shot;
      const own = Object.fromEntries(Object.entries({ spread, wall, shadow }).filter(([, v]) => v !== undefined));
      if (Object.keys(own).length) tl.to(stage, { ...own, ...vars }, at);
      if (shot.css) tl.to(root, { ...shot.css, ...vars }, at);
    });
  });
  tl.set({}, {}, list.length);
  tl.progress(1).progress(0); // rekam semua nilai awal lebih dulu

  const progress = list.map(() => 0);
  let settled = false;
  const apply = () => {
    const time = progress.reduce((a, b) => a + b, 0);
    if (reduced || !settled) tl.time(time);
    else gsap.to(tl, { time, duration: 0.7, ease: "power3.out", overwrite: true });
    if (time > 0.05) ui.set({ loadAll: true });
    const g = list.findIndex((a) => a.section === "#gallery" && a.start === "top top");
    const open = progress[g] > 0.3 && progress[g + 1] < 0.12;
    ui.set(open ? { galleryOpen: true } : { galleryOpen: false, hovered: null });
    ui.set({ viewing: progress[g + 1] > 0.55 && progress[g + 2] < 0.4 });
    const c = list.findIndex((a) => a.section === "#collection" && a.start === "top top");
    ui.set({ idle: progress[c] > 0.08 && progress[c] < 0.96 });
  };
  const triggers = list.map((act, i) =>
    ScrollTrigger.create({
      trigger: act.section,
      start: act.start,
      end: act.end,
      onUpdate: (self) => { progress[i] = self.progress; apply(); },
      onRefresh: (self) => { progress[i] = self.progress; apply(); },
    }),
  );
  settled = true;

  return () => {
    triggers.forEach((t) => t.kill());
    gsap.killTweensOf(tl);
    tl.kill();
  };
}
