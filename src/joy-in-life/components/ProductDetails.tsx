"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { PRODUCTS } from "../lib/products";
import { ui, useUi } from "../lib/ui-store";
import { ArrowIcon } from "./ArrowIcon";
import { StoreButton } from "./StoreButton";

const close = () => ui.set({ selected: null });
const step = (by: number) => ui.set({ selected: ((ui.get().selected ?? 0) + by + PRODUCTS.length) % PRODUCTS.length });

/** Panel detail produk yang sedang difokuskan kamera. `flat` = perangkat tanpa WebGL, tampilkan foto. */
export function ProductDetails({ flat }: { flat: boolean }) {
  const selected = useUi((s) => s.selected);
  const open = selected !== null;
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    closeButton.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (opener?.isConnected && opener !== document.body) opener.focus({ preventScroll: true });
    };
  }, [open]);

  const p = open ? PRODUCTS[selected] : null;
  return (
    <AnimatePresence>
      {p && (
        <motion.section
          data-ui role="dialog" aria-label={`${p.name} details`}
          className="absolute inset-x-0 bottom-0 z-10 px-(--gutter) pb-8 lg:inset-x-auto lg:right-[6vw] lg:bottom-auto lg:top-1/2 lg:w-[min(38vw,540px)] lg:-translate-y-1/2 lg:px-0"
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24, transition: { duration: 0.25 } }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {flat && <Image src={p.image} alt="" width={360} height={450} className="mx-auto w-48" />}
          <motion.div key={p.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} aria-live="polite">
            <h3 className="joy-display text-[clamp(2.4rem,5vw,4.8rem)]">{p.name}</h3>
            <p className="mt-3 font-medium text-(--joy-accent)">{p.category}</p>
            <p className="joy-body mt-4 max-w-[36ch]">{p.description}</p>
          </motion.div>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <StoreButton store="joyInLife" variant="light" label="Find it on Shopee" />
            <div className="flex gap-2">
              <RoundButton label="Previous charm" onClick={() => step(-1)}><span className="rotate-180"><ArrowIcon /></span></RoundButton>
              <RoundButton label="Next charm" onClick={() => step(1)}><ArrowIcon /></RoundButton>
              <button ref={closeButton} type="button" onClick={close} aria-label="Close details" className="joy-glass grid size-13 cursor-pointer place-items-center rounded-full">
                <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M5 5l14 14M19 5 5 19" /></svg>
              </button>
            </div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

function RoundButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return <button type="button" onClick={onClick} aria-label={label} className="joy-glass grid size-13 cursor-pointer place-items-center rounded-full">{children}</button>;
}
