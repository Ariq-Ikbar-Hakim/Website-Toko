"use client";
import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { createDirector } from "./animations/director";
import { SceneBoundary } from "./components/SceneBoundary";
import { SiteHeader } from "./components/SiteHeader";
import { useCompact, useMedia, useReducedMotion, useTall } from "./hooks/use-media";
import { useSmoothScroll } from "./hooks/use-smooth-scroll";
import { useWebGL } from "./hooks/use-webgl";
import { ScrollTrigger, useGSAP } from "./lib/gsap";
import { GALLERY } from "./lib/products";
import { jumpTo } from "./lib/stage";
import { ui, useUi } from "./lib/ui-store";
import { CallToAction } from "./sections/CallToAction";
import { Collection } from "./sections/Collection";
import { Gallery } from "./sections/Gallery";
import { Hero } from "./sections/Hero";
import { Reviews } from "./sections/Reviews";
import { Specs } from "./sections/Specs";
import { WhyUs } from "./sections/WhyUs";

// Three.js dimuat terpisah supaya judul dan tombol tampil lebih dulu.
const ProductScene = dynamic(() => import("./three/ProductScene"), { ssr: false });

/** Posisi terakhir di halaman ini, supaya "Kembali" dari Lihat 3D tidak mengulang dari atas. */
let leftAt = 0;

const StillProduct = () => (
  <div className="absolute inset-x-0 top-0 flex h-svh items-center justify-center lg:justify-end lg:pr-[10vw]">
    <Image src={GALLERY[0].look.image} alt="" width={600} height={750} unoptimized className="h-[62svh] w-auto opacity-90" />
  </div>
);

export function LandingPage() {
  const router = useRouter();
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const tall = useTall();
  const strong = useMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
  const webgl = useWebGL();
  const compact = useCompact();
  const idle = useUi((s) => s.idle);
  useSmoothScroll(!reduced && !compact);

  // Dibuat setelah semua bagian memasang pin-nya, jadi posisi scroll-nya sudah benar.
  useGSAP(() => (compact ? undefined : createDirector(root.current!, { tall, reduced })), { dependencies: [tall, reduced, compact], revertOnUpdate: true });

  useEffect(() => {
    let alive = true;
    const y = leftAt;
    // Posisi baru benar setelah semua bagian yang dipaku ikut dihitung.
    document.fonts.ready.then(() => {
      if (!alive) return;
      ScrollTrigger.refresh();
      const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
      if (target) jumpTo(target.getBoundingClientRect().top + window.scrollY);
      else if (y) jumpTo(y);
    });
    return () => { alive = false; ui.reset(); };
  }, []);

  return (
    <div ref={root} className="joy" lang="id" onClickCapture={() => { leftAt = window.scrollY; }}>
      <div className="joy-backdrop" aria-hidden />
      <SiteHeader />
      {!compact && <div className={webgl === false ? "absolute inset-0 z-10" : "joy-canvas"} data-idle={idle} aria-hidden>
        {webgl === false && <StillProduct />}
        {webgl && (
          <SceneBoundary fallback={<StillProduct />}>
            <ProductScene eventSource={root} tall={tall} reduced={reduced} strong={strong} onOpen={(i) => router.push(GALLERY[i].href)} />
          </SceneBoundary>
        )}
      </div>}
      <main>
        <Hero compact={compact} />
        <Specs />
        <Collection />
        <Gallery />
        <WhyUs />
        <Reviews />
        <CallToAction />
      </main>
    </div>
  );
}
