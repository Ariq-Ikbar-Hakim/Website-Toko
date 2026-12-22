"use client";
import { Component, useEffect, useRef, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { createDirector } from "./animations/director";
import { SiteHeader } from "./components/SiteHeader";
import { useMedia, useReducedMotion, useTall } from "./hooks/use-media";
import { useSmoothScroll } from "./hooks/use-smooth-scroll";
import { useWebGL } from "./hooks/use-webgl";
import { ScrollTrigger, useGSAP } from "./lib/gsap";
import { PRODUCTS } from "./lib/products";
import { ui, useUi } from "./lib/ui-store";
import { CallToAction } from "./sections/CallToAction";
import { Collection } from "./sections/Collection";
import { Gallery } from "./sections/Gallery";
import { Hero } from "./sections/Hero";
import { Reviews } from "./sections/Reviews";
import { Specs } from "./sections/Specs";
import { Viewer } from "./sections/Viewer";
import { WhyUs } from "./sections/WhyUs";

// Three.js dimuat terpisah supaya judul dan tombol tampil lebih dulu.
const ProductScene = dynamic(() => import("./three/ProductScene"), { ssr: false });

/** Kalau adegan 3D gagal, halaman tetap utuh dengan foto produk. */
class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

const StillProduct = () => (
  <div className="absolute inset-x-0 top-0 flex h-svh items-center justify-center lg:justify-end lg:pr-[10vw]">
    <Image src={PRODUCTS[0].image} alt="" width={600} height={750} unoptimized className="h-[62svh] w-auto opacity-90" />
  </div>
);

export function LandingPage() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const tall = useTall();
  const strong = useMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
  const webgl = useWebGL();
  const idle = useUi((s) => s.idle);
  useSmoothScroll(!reduced);

  // Dibuat setelah semua bagian memasang pin-nya, jadi posisi scroll-nya sudah benar.
  useGSAP(() => createDirector(root.current!, { tall, reduced }), { dependencies: [tall, reduced], revertOnUpdate: true });

  // Pengunjung yang meminta sedikit gerakan memulai putar otomatis sendiri.
  useEffect(() => ui.set({ auto: !reduced }), [reduced]);

  useEffect(() => {
    let alive = true;
    document.fonts.ready.then(() => { if (alive) ScrollTrigger.refresh(); });
    return () => { alive = false; ui.reset(); };
  }, []);

  return (
    <div ref={root} className="joy" lang="id">
      <div className="joy-backdrop" aria-hidden />
      <SiteHeader />
      <div className={webgl === false ? "absolute inset-0 z-10" : "joy-canvas"} data-idle={idle} aria-hidden>
        {webgl === false && <StillProduct />}
        {webgl && (
          <SceneBoundary fallback={<StillProduct />}>
            <ProductScene eventSource={root} tall={tall} reduced={reduced} strong={strong} />
          </SceneBoundary>
        )}
      </div>
      <main>
        <Hero />
        <Specs />
        <Collection />
        <Gallery />
        <Viewer flat={webgl === false} />
        <WhyUs />
        <Reviews />
        <CallToAction />
      </main>
    </div>
  );
}
