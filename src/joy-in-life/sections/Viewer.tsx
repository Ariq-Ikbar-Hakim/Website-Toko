"use client";
import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { StoreButton } from "../components/StoreButton";
import { ScrollTrigger, useGSAP } from "../lib/gsap";
import { PRODUCTS } from "../lib/products";
import { ui, useUi } from "../lib/ui-store";
import { face, toggleAuto, turn, view } from "../lib/view";

/** Radian per piksel geseran. */
const DRAG = 0.009;

/** Tempat memutar satu gantungan: geser, tampak depan, tampak belakang, atau putar otomatis. */
export function Viewer({ flat }: { flat: boolean }) {
  const pin = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const last = useRef({ x: 0, y: 0, time: 0 });
  const chosen = useUi((s) => s.chosen);
  const auto = useUi((s) => s.auto);
  const side = useUi((s) => s.side);
  const p = PRODUCTS[chosen];

  // Pilihan yang aktif selalu terlihat di deretan bawah.
  useEffect(() => {
    const list = strip.current, item = list?.children[chosen] as HTMLElement | undefined;
    if (list && item) list.scrollTo({ left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2, behavior: "smooth" });
  }, [chosen]);

  // Ditahan sebentar di layar supaya tidak terlewat saat menggulir.
  useGSAP(() => {
    ScrollTrigger.create({ id: "viewer", trigger: pin.current, start: "top top", end: "+=70%", pin: true, anticipatePin: 1 });
  });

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

  const tool = (on: boolean) =>
    `min-h-11 cursor-pointer rounded-full border px-4 text-[0.95rem] font-medium transition-colors lg:px-5 ${on ? "border-white bg-white text-[#050505]" : "border-white/25 bg-(--joy-glass) hover:bg-white/20"}`;

  return (
    <section id="putar" aria-labelledby="putar-title" className="joy-layer">
      <div ref={pin} className="relative flex h-svh min-h-[560px] flex-col overflow-hidden px-(--gutter) pt-[max(76px,10svh)] pb-[max(16px,3svh)]">
        {flat ? (
          <Image src={p.image} alt={`Gantungan kunci ${p.name}`} width={720} height={900} unoptimized className="pointer-events-none absolute inset-x-0 top-[24svh] mx-auto h-[40svh] w-auto lg:top-[12svh] lg:left-[30vw] lg:h-[60svh]" />
        ) : (
          <div
            tabIndex={0} role="group" aria-label={`Model 3D ${p.name}. Geser atau tekan panah kiri dan kanan untuk memutar.`}
            className="absolute inset-0 cursor-grab touch-pan-y select-none active:cursor-grabbing"
            onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onKeyDown={key}
          />
        )}

        <motion.div key={p.id} aria-live="polite" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none relative max-w-[34rem] lg:my-auto lg:w-[36vw]">
          <h2 id="putar-title" className="joy-display text-[clamp(2rem,4.6vw,4.6rem)]">{p.name}</h2>
          <p className="joy-body mt-3 max-w-[36ch] max-lg:text-[0.95rem] max-lg:leading-normal lg:mt-5">{p.description}</p>
          <StoreButton store="joyInLife" variant="light" label="Cari di Shopee" className="pointer-events-auto mt-7 max-lg:hidden!" />
        </motion.div>

        <div className="relative mt-auto lg:mt-0">
          {!flat && (
            <div className="flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Tampilan">
              <button type="button" aria-pressed={side === "front"} onClick={() => face("front")} className={tool(side === "front")}>Depan</button>
              <button type="button" aria-pressed={side === "back"} onClick={() => face("back")} className={tool(side === "back")}>Belakang</button>
              <button type="button" aria-pressed={auto} onClick={toggleAuto} className={tool(auto)}>Putar otomatis</button>
            </div>
          )}
          <ul ref={strip} aria-label="Pilih gantungan kunci" className="joy-strip relative mt-4 flex gap-2 overflow-x-auto max-lg:-mx-(--gutter) max-lg:px-(--gutter) lg:justify-center">
            {PRODUCTS.map((item, i) => (
              <li key={item.id} className="shrink-0">
                <button type="button" aria-pressed={i === chosen} title={item.name}
                  onClick={() => ui.set({ chosen: i })}
                  className={`flex h-full w-24 cursor-pointer flex-col items-center rounded-2xl border px-2 pt-2 pb-2.5 text-center text-[0.8rem] leading-tight font-medium transition-colors lg:w-28 ${i === chosen ? "border-(--joy-accent) bg-white/20" : "border-white/12 bg-(--joy-glass) hover:bg-white/15"}`}>
                  <Image src={item.image} alt="" width={64} height={80} className="h-16 w-auto lg:h-20" />
                  <span className="mt-1.5 grid min-h-[2.5em] place-items-center">{item.name}</span>
                </button>
              </li>
            ))}
          </ul>
          <StoreButton store="joyInLife" variant="light" label="Cari di Shopee" className="mt-4 w-full lg:hidden!" />
        </div>
      </div>
    </section>
  );
}
