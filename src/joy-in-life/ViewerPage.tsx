"use client";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowIcon } from "./components/ArrowIcon";
import { SceneBoundary } from "./components/SceneBoundary";
import { SiteHeader } from "./components/SiteHeader";
import { StoreButton } from "./components/StoreButton";
import { useCompact, useMedia, useReducedMotion } from "./hooks/use-media";
import { useWebGL } from "./hooks/use-webgl";
import { findLook, PRODUCTS, viewerPath } from "./lib/products";
import { ui, useUi } from "./lib/ui-store";
import { face, resetView, toggleAuto, turn, view } from "./lib/view";

const ViewerScene = dynamic(() => import("./three/ViewerScene"), { ssr: false });

/** Radian per piksel geseran. */
const DRAG = 0.009;

const pill = (on: boolean) =>
  `min-h-11 cursor-pointer rounded-full border px-4 text-[0.95rem] font-medium whitespace-nowrap transition-colors ${on ? "border-white bg-white text-[#050505]" : "border-white/25 bg-(--joy-glass) hover:bg-white/20"}`;

/** Di HP, pilihan produk berupa tulisan bergaris bawah dan tombol tampilan menyatu, supaya modelnya yang menonjol. */
const TAB = "max-lg:min-h-10! max-lg:rounded-none! max-lg:border-0! max-lg:border-b-2! max-lg:bg-transparent! max-lg:px-1!";
const tab = (on: boolean) => `${TAB} ${on ? "max-lg:border-white! max-lg:text-white!" : "max-lg:border-transparent! max-lg:text-(--joy-soft)!"}`;
const segment = (on: boolean) => `max-lg:flex-1 max-lg:border-0! max-lg:px-3! max-lg:text-[0.9rem]! ${on ? "" : "max-lg:bg-transparent!"}`;

/** Halaman khusus untuk memutar satu gantungan dan memilih produk atau variannya. */
export function ViewerPage() {
  // Alamat adalah satu-satunya sumber pilihan, jadi isi halaman tidak pernah berbeda dari alamatnya.
  const params = useSearchParams();
  const { product, variant } = findLook(params.get("produk"), params.get("varian"));
  // Model yang sudah siap digambar; selama belum, fotonya yang tampil.
  const [ready, setReady] = useState("");
  const tabs = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const last = useRef({ x: 0, y: 0, time: 0 });
  const reduced = useReducedMotion();
  const strong = useMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
  const compact = useCompact();
  const webgl = useWebGL();
  const auto = useUi((s) => s.auto);
  const side = useUi((s) => s.side);

  const p = PRODUCTS[product];
  const v = p.variants[variant];
  const full = `${p.title}, ${v.label}`;

  // Pengunjung yang meminta sedikit gerakan memulai putar otomatis sendiri.
  useEffect(() => {
    ui.set({ auto: !reduced });
    return () => { ui.reset(); resetView(); };
  }, [reduced]);

  // Pilihan yang aktif selalu terlihat di deretannya.
  useEffect(() => {
    for (const [list, index] of [[tabs.current, product], [strip.current, variant]] as const) {
      const item = list?.children[index] as HTMLElement | undefined;
      if (list && item) list.scrollTo({ left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2, behavior: "smooth" });
    }
  }, [product, variant]);

  const choose = (nextProduct: number, nextVariant = 0) => {
    const next = PRODUCTS[nextProduct];
    window.history.replaceState(null, "", viewerPath(next, next.variants[nextVariant]));
  };

  const start = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    last.current = { x: e.clientX, y: e.clientY, time: e.timeStamp };
    view.dragging = true;
    view.speed = 0;
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!view.dragging) return;
    const { x, y, time } = last.current;
    const yaw = (e.clientX - x) * DRAG;
    turn(yaw, e.pointerType === "mouse" ? (e.clientY - y) * DRAG * 0.6 : 0);
    view.speed = Math.max(-8, Math.min(8, yaw / Math.max((e.timeStamp - time) / 1000, 0.008)));
    last.current = { x: e.clientX, y: e.clientY, time: e.timeStamp };
  };
  const end = (e: PointerEvent<HTMLDivElement>) => {
    if (e.timeStamp - last.current.time > 80) view.speed = 0; // sudah berhenti sebelum dilepas
    view.dragging = false;
  };
  const key = (e: KeyboardEvent) => {
    const by = { ArrowLeft: -0.3, ArrowRight: 0.3 }[e.key];
    if (!by) return;
    e.preventDefault();
    if (auto) toggleAuto();
    turn(by, 0);
  };

  const loading = ready !== v.model;
  // Foto muncul setelah jeda singkat, jadi tidak berkedip kalau modelnya sudah pernah dimuat.
  const fade = (on: boolean) => `absolute inset-0 transition-opacity ${loading ? "delay-300 duration-200" : "duration-300"} ${on ? "" : "opacity-0"}`;
  const fail = () => {
    setReady("");
    void import("./three/KeychainModel").then((m) => m.forgetModel(v.model));
  };

  return (
    <div className="joy" lang="id">
      <div className="joy-backdrop joy-backdrop-viewer" aria-hidden />
      <SiteHeader />
      <main className="joy-viewer joy-layer px-(--gutter) max-lg:gap-y-3 max-lg:pt-[64px] max-lg:pb-[max(14px,env(safe-area-inset-bottom))] lg:pt-[84px] lg:[@media(max-height:780px)]:pt-[72px] lg:pb-[max(16px,3svh)] lg:grid lg:min-h-[max(100svh,560px)] lg:grid-cols-2 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[minmax(min-content,1fr)_auto] lg:gap-x-10 lg:gap-y-4">
        <div className="max-lg:contents lg:self-center">
          <div className="max-lg:contents">
          <div className="joy-viewer-tabs max-lg:flex max-lg:min-w-0 max-lg:items-center max-lg:gap-2">
          <Link href="/" className="inline-flex min-h-11 items-center gap-2 max-lg:-ml-3 max-lg:min-w-11 max-lg:shrink-0 max-lg:justify-center max-lg:text-white text-(--joy-soft) underline-offset-8 hover:text-white hover:underline">
            <span className="rotate-180" aria-hidden><ArrowIcon /></span><span className="max-lg:sr-only">Kembali ke halaman utama</span>
          </Link>
          <div ref={tabs} role="group" aria-label="Pilih produk" className="joy-strip relative mt-2 flex gap-2 overflow-x-auto max-lg:mt-0 max-lg:-mr-(--gutter) max-lg:gap-4 max-lg:pr-(--gutter) lg:mt-[min(16px,2svh)] lg:flex-wrap">
            {PRODUCTS.map((item, i) => (
              <button key={item.id} type="button" aria-pressed={i === product} onClick={() => choose(i)} className={`${pill(i === product)} ${tab(i === product)} shrink-0 lg:min-h-10!`}>{item.name}</button>
            ))}
          </div>
          </div>
          <div aria-live="polite" className="joy-viewer-title">
            <motion.div key={v.model} className="max-lg:flex max-lg:flex-col-reverse max-lg:items-center max-lg:text-center" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
              <h1 className={`joy-display max-lg:mt-1 max-lg:max-w-[46ch] max-lg:font-(family-name:--font-zen)! max-lg:text-[0.85rem]! max-lg:leading-snug! max-lg:font-normal! max-lg:tracking-normal! max-lg:text-(--joy-soft) lg:mt-[min(28px,3.4svh)] ${p.title.length > 65 ? "text-[clamp(1.25rem,min(2vw,3.5svh),2.25rem)] leading-[1.18]!" : p.title.length > 30 ? "text-[clamp(1.5rem,min(2.7vw,4.6svh),3rem)] leading-[1.12]!" : "text-[clamp(1.75rem,min(3.5vw,6svh),3.75rem)] leading-[1.08]!"}`}>{p.title}</h1>
              <p className="text-[clamp(1.1rem,1.6vw,1.5rem)] font-medium max-lg:text-[1.35rem] max-lg:leading-tight max-lg:font-bold lg:mt-[min(16px,1.8svh)]">{v.label}</p>
              <p className="joy-body mt-2 max-w-[46ch] max-lg:hidden">{v.description ?? p.description}</p>
            </motion.div>
          </div>
          </div>
          <StoreButton store="joyInLife" variant="light" label="Cari di Shopee" className="mt-[min(28px,2.6svh)] max-lg:hidden!" />
        </div>

        <div className="joy-viewer-model flex min-h-0 flex-col gap-3 max-lg:gap-2">
          <div className="relative min-h-0 flex-1 max-lg:-mx-(--gutter)">
            <div className={fade(loading)}><Image src={v.image} alt={webgl ? "" : full} fill unoptimized className="object-contain p-4" /></div>
            {webgl && (
              <SceneBoundary fallback={null} resetKey={v.model} onFail={fail}>
                <div className={`joy-viewer-canvas ${fade(!loading)}`} aria-hidden><ViewerScene look={v} reduced={reduced} strong={strong} simple={compact} onReady={setReady} /></div>
              </SceneBoundary>
            )}
            {webgl && (
              <div
                tabIndex={0} role="group" aria-label={`Model 3D ${full}. Geser atau tekan panah kiri dan kanan untuk memutar.`}
                className="absolute inset-0 cursor-grab touch-pan-y rounded-3xl select-none active:cursor-grabbing"
                onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onKeyDown={key}
              />
            )}
          </div>
          {webgl !== false && (
            <div className="flex items-center justify-center gap-2 max-lg:mx-auto max-lg:w-full max-lg:max-w-[360px] max-lg:gap-0 max-lg:rounded-full max-lg:bg-(--joy-glass) max-lg:p-1 lg:flex-wrap" role="group" aria-label="Tampilan">
              <button type="button" aria-pressed={side === "front"} onClick={() => face("front")} className={`${pill(side === "front")} ${segment(side === "front")}`}>Depan</button>
              <button type="button" aria-pressed={side === "back"} onClick={() => face("back")} className={`${pill(side === "back")} ${segment(side === "back")}`}>Belakang</button>
              <button type="button" aria-pressed={auto} onClick={toggleAuto} className={`${pill(auto)} ${segment(auto)}`}>Putar otomatis</button>
            </div>
          )}
        </div>

        <div className="joy-viewer-pick min-w-0 lg:col-span-2">
          <ul ref={strip} aria-label={`Pilih varian ${p.name}`} className="joy-strip relative flex gap-2 overflow-x-auto max-lg:-mx-(--gutter) max-lg:px-(--gutter)">
            {p.variants.map((item, i) => (
              <li key={item.id} className="shrink-0 first:ml-auto last:mr-auto">
                <button type="button" aria-pressed={i === variant} onClick={() => choose(product, i)}
                  className={`flex h-full w-24 max-lg:size-15 max-lg:justify-center max-lg:p-1! cursor-pointer flex-col items-center rounded-2xl border px-2 pt-2 pb-2.5 text-center text-[0.8rem] leading-tight font-medium transition-colors lg:w-26 ${i === variant ? "border-(--joy-accent) bg-white/20" : "border-white/12 bg-(--joy-glass) hover:bg-white/15"}`}>
                  <Image src={item.image} alt="" width={64} height={80} unoptimized className="h-12 w-auto lg:h-[min(80px,8svh)]" />
                  <span className="mt-1.5 grid min-h-[2.5em] place-items-center max-lg:sr-only">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
          <StoreButton store="joyInLife" variant="light" label="Cari di Shopee" className="mt-3 min-h-12! w-full lg:hidden!" />
        </div>
      </main>
    </div>
  );
}
