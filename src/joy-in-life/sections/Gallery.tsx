"use client";
import { useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useMedia } from "../hooks/use-media";
import { gsap, useGSAP } from "../lib/gsap";
import { PRODUCTS } from "../lib/products";
import { ui, useUi } from "../lib/ui-store";
import { openViewer } from "../lib/view";

/** Isi 3D-nya digambar oleh ProductScene; di sini hanya judul dan tombol nama. */
export function Gallery() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const open = useUi((s) => s.galleryOpen);
  const hovered = useUi((s) => s.hovered);
  const canHover = useMedia("(hover: hover)", true);

  useGSAP(() => {
    gsap.timeline({ scrollTrigger: { id: "gallery", trigger: pin.current, start: "top top", end: "+=180%", pin: true, scrub: 0.5, anticipatePin: 1 } })
      .fromTo("[data-heading]", { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.18, ease: "power2.out" }, 0.04)
      .to({}, { duration: 0.8 });
  }, { scope: root });

  return (
    <section ref={root} id="gallery" aria-labelledby="gallery-title" className={`joy-layer ${hovered !== null ? "cursor-pointer" : ""}`}>
      <div ref={pin} className="relative h-svh overflow-hidden">
        <div className="px-(--gutter) pt-[max(88px,12svh)] text-center">
          <h2 data-heading id="gallery-title" className="joy-display text-[clamp(2rem,4.2vw,4.2rem)]">Lihat semuanya dalam 3D</h2>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div data-ui className="absolute inset-x-0 bottom-0 px-(--gutter) pb-[max(24px,5svh)] text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
              <p className="mb-4 text-(--joy-soft)">{canHover ? "Klik" : "Ketuk"} gantungan untuk memutarnya</p>
              <ul className="flex flex-wrap justify-center gap-2">
                {PRODUCTS.map((p, i) => (
                  <li key={p.id}>
                    <button type="button" onClick={() => openViewer(i)}
                      onPointerEnter={(e) => { if (e.pointerType === "mouse") ui.set({ hovered: i }); }} onPointerLeave={() => ui.set({ hovered: null })}
                      onFocus={() => ui.set({ hovered: i })} onBlur={() => ui.set({ hovered: null })}
                      className={`min-h-11 cursor-pointer rounded-full border px-4 text-[0.95rem] font-medium transition-colors ${hovered === i ? "border-(--joy-accent) bg-(--joy-accent) text-[#050505]" : "border-white/20 bg-(--joy-glass)"}`}>
                      {p.name}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
