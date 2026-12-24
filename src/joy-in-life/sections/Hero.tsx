"use client";
import { useRef } from "react";
import Link from "next/link";
import { ArrowIcon } from "../components/ArrowIcon";
import { HeroKeychain } from "../components/HeroKeychain";
import { gsap, useGSAP, WIDE } from "../lib/gsap";

export function Hero({ compact }: { compact: boolean }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-line]", { yPercent: 105, duration: 1.4, ease: "expo.out", stagger: 0.12, delay: 0.1 });
      gsap.from("[data-after]", { opacity: 0, y: 24, duration: 1, ease: "power3.out", stagger: 0.1, delay: 0.7 });
    });
    mm.add(`${WIDE} and (prefers-reduced-motion: no-preference)`, () => {
      // Paralaks: judul tertinggal di belakang produk, tulisan kecil pergi lebih dulu.
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-title]", { yPercent: 38, ease: "none", scrollTrigger: st });
      gsap.to("[data-title]", { opacity: 0, ease: "power1.in", scrollTrigger: { ...st, end: "85% top" } });
      gsap.to("[data-foot]", { yPercent: -60, opacity: 0, ease: "none", scrollTrigger: { ...st, end: "55% top" } });
    });
  }, { scope: root });

  return (
    <section ref={root} id="top" className="relative flex h-svh min-h-[560px] flex-col justify-between px-(--gutter) pt-[max(84px,12svh)] pb-[max(28px,6svh)] max-lg:min-h-[480px] max-lg:pt-[92px] max-lg:pb-[max(20px,3svh)] max-lg:landscape:min-h-[340px]">
      <h1 data-title className="joy-display joy-hero-title relative z-0 max-lg:flex max-lg:justify-center max-lg:gap-[.24em]" aria-label="Joy in Life">
        <span className="-mb-[.2em] block overflow-hidden pt-[.06em] pb-[.22em]" aria-hidden><span data-line className="block">JOY IN</span></span>
        <span className="-mb-[.2em] block overflow-hidden pt-[.06em] pb-[.22em]" aria-hidden><span data-line className="block">LIFE</span></span>
      </h1>
      <div className="relative min-h-0 flex-1 lg:hidden">{compact && <HeroKeychain />}</div>
      <div data-foot className="joy-layer flex flex-wrap items-center gap-x-10 gap-y-5 max-lg:justify-center max-lg:gap-y-4 max-lg:text-center">
        <p data-after className="max-lg:text-(--joy-soft) text-[clamp(1.15rem,1.9vw,1.75rem)] font-medium">Gantungan Kunci Premium</p>
        <div data-after className="flex flex-wrap gap-3 max-sm:w-full max-sm:*:flex-1 max-sm:*:px-4">
          <a href="#collection" className="joy-btn joy-btn-light">Jelajahi Koleksi <ArrowIcon /></a>
          <Link href="/lihat-3d" className="joy-btn joy-btn-glass">Lihat 3D</Link>
        </div>
      </div>
    </section>
  );
}
