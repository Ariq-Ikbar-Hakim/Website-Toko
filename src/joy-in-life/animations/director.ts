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
    ? { camera: { x: 0, y: 0.3, z: 13 }, target: { x: 0, y: 0.3 }, product: { x: 0.15, y: -0.5, ry: -0.35, scale: 0.95 }, light: { x: 3, key: 1, accent: 0.5 } }
    : { camera: { x: 0, y: 0.3, z: 10 }, target: { x: 0, y: 0.3 }, product: { x: 2.35, y: -0.35, ry: -0.4, scale: 1.1 }, light: { x: 3, key: 1, accent: 0.5 } };
}

function acts(tall: boolean): Act[] {
  // Layar tegak: produk di atas, tulisan di bawah. Layar lebar: produk di kanan, tulisan di kiri.
  const close = tall ? { x: 0, y: 0.75 } : { x: 1.15, y: 0 };
  const z = (n: number) => (tall ? n * 1.45 : n);
  return [
    {
      section: "#specs", start: "top bottom", end: "top top",
      shots: [{ camera: { z: z(6.2), y: 0 }, target: { y: 0 }, product: { ...close, ry: 0.5, scale: 1.15 }, light: { x: -3, accent: 0.8 } }],
    },
    {
      section: "#specs", start: "top top", end: "bottom bottom",
      shots: [
        { camera: { z: z(4.6) }, product: { ry: 1.12 }, light: { x: 4, accent: 1.4 } }, // tepi akrilik
        { camera: { z: z(5.8) }, product: { ry: Math.PI + 0.15 }, light: { x: -2 } }, // sisi belakang
        { camera: { z: z(5.2), y: -0.8 }, product: { ry: TAU - 0.35, rx: -0.12 }, light: { x: 3 } },
        { camera: { z: z(3.9), y: 0.5 }, target: { y: 0.15 }, product: { ry: TAU + 0.55, rx: 0.1 }, light: { x: -5, key: 1.5 } }, // kilap permukaan
        { camera: { z: z(4.4), y: tall ? 1.9 : 2.3 }, target: { y: tall ? 1.7 : 2.25 }, product: { ry: TAU - 0.3, rx: 0 }, light: { x: 3, key: 1.2 } }, // ring logam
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
      shots: [{ camera: { z: tall ? 15 : 11.5, y: tall ? 0 : 0.7 }, product: { x: 0, y: tall ? 0.4 : 0.1, ry: TAU * 2, scale: 0.9 }, light: { x: -3 }, css: { "--joy-glow": "rgba(255,92,92,.16)" }, ease: "power2.out" }],
    },
    {
      section: "#gallery", start: "top top", end: "bottom bottom",
      shots: [
        { spread: 1, light: { accent: 1.6, x: 3 }, ease: "power2.inOut" },
        { light: { x: -3 } },
        { light: { x: 3 } },
      ],
    },
    {
      section: "#why", start: "top bottom", end: "top top",
      shots: [{ spread: 0, camera: { z: tall ? 14 : 9, y: 0 }, product: { x: tall ? 2.15 : 2.3, y: tall ? 0.6 : -0.3, ry: TAU * 2.5, scale: tall ? 0.62 : 1.05 }, light: { x: 3, accent: 0.8 }, css: { "--joy-glow": "rgba(255,255,255,.10)" } }],
    },
    {
      section: "#why", start: "top top", end: "bottom bottom",
      shots: [{ product: { ry: TAU * 3.4, y: tall ? 0.2 : -0.1 }, light: { x: -3 } }],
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
        product: { x: tall ? 0 : 2.3, y: tall ? 1.05 : -0.05, ry: TAU * 5 - 0.3, scale: tall ? 0.95 : 1.2 },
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
    ui.set(open ? { galleryOpen: true } : { galleryOpen: false, hovered: null, selected: null });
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
