"use client";
import { useRef } from "react";
import { StoreButton } from "../components/StoreButton";
import { gsap, useGSAP } from "../lib/gsap";

export function CallToAction() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.from("[data-rise]", { y: 90, opacity: 0, ease: "power2.out", stagger: 0.12, scrollTrigger: { trigger: root.current, start: "top 45%", end: "top 2%", scrub: 0.5 } });
  }, { scope: root });
  return (
    <section ref={root} id="buy" aria-labelledby="buy-title" className="joy-layer flex min-h-svh flex-col justify-end px-(--gutter) pt-24 pb-8 text-[#050505] lg:justify-between">
      <div className="lg:my-auto">
        <h2 data-rise id="buy-title" className="joy-display max-w-[13ch] text-[clamp(2.5rem,min(6.6vw,12svh),7rem)] max-lg:max-w-none">Siap Punya Gantungan Kunci Favoritmu?</h2>
        <div data-rise className="mt-8 flex flex-wrap gap-3 lg:mt-12">
          <StoreButton store="joyInLife" variant="dark" className="max-sm:w-full" />
          <StoreButton store="bonekaMurah" variant="line" className="max-sm:w-full" />
        </div>
      </div>
      <p className="mt-8 text-[0.95rem] font-medium">Joy In Life, gantungan kunci premium dari Indonesia. Tersedia di Shopee.</p>
    </section>
  );
}
