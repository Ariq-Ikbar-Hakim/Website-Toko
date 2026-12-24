"use client";
import { useRef } from "react";
import { StoreButton } from "../components/StoreButton";
import Image from "next/image";
import { gsap, useGSAP, WIDE } from "../lib/gsap";
import { GALLERY } from "../lib/products";

export function CallToAction() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => void gsap.matchMedia().add(WIDE, () => {
    gsap.from("[data-rise]", { y: 90, opacity: 0, ease: "power2.out", stagger: 0.12, scrollTrigger: { trigger: root.current, start: "top 45%", end: "top 2%", scrub: 0.5 } });
  }), { scope: root });
  return (
    <section ref={root} id="buy" aria-labelledby="buy-title" className="joy-layer flex min-h-svh flex-col justify-end px-(--gutter) pt-24 pb-8 max-lg:min-h-0 max-lg:pt-12 max-lg:text-center lg:justify-between lg:text-[#050505]">
      <Image src={GALLERY[0].look.image} alt="" width={240} height={300} unoptimized className="mx-auto mb-6 h-[min(38svh,300px)] w-auto lg:hidden" />
      <div className="lg:my-auto">
        <h2 data-rise id="buy-title" className="joy-display max-w-[13ch] text-[clamp(2.5rem,min(6.6vw,12svh),7rem)] max-lg:max-w-none max-lg:text-[clamp(2rem,8.5vw,3rem)]">Siap Punya Gantungan Kunci Favoritmu?</h2>
        <div data-rise className="mt-8 flex flex-wrap gap-3 max-lg:justify-center lg:mt-12">
          <StoreButton store="joyInLife" variant="dark" className="max-sm:w-full" />
          <StoreButton store="bonekaMurah" variant="line" className="max-sm:w-full" />
        </div>
      </div>
      <p className="mt-8 text-[0.95rem] font-medium max-lg:text-(--joy-soft)">Joy In Life, gantungan kunci premium dari Indonesia. Tersedia di Shopee.</p>
    </section>
  );
}
