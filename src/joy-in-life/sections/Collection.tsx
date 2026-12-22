"use client";
import { useRef } from "react";
import Image from "next/image";
import { TiltCard } from "../components/TiltCard";
import { gsap, type ScrollTrigger, useGSAP } from "../lib/gsap";
import { PRODUCTS } from "../lib/products";
import { scrollToY } from "../lib/stage";
import { openViewer } from "../lib/view";

export function Collection() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);

  useGSAP(() => {
    const distance = () => Math.max(0, track.current!.scrollWidth - window.innerWidth);
    const slide = gsap.to(track.current, {
      x: () => -distance(), ease: "none",
      scrollTrigger: { trigger: pin.current, start: "top top", end: () => `+=${distance() * 1.15}`, pin: true, scrub: 0.4, invalidateOnRefresh: true, anticipatePin: 1 },
    });
    trigger.current = slide.scrollTrigger ?? null;
    // Lapisan paralaks: gambar bergerak sedikit berlawanan arah dengan kartunya.
    gsap.utils.toArray<HTMLElement>("[data-shot]").forEach((el) => {
      gsap.fromTo(el, { xPercent: 9 }, { xPercent: -9, ease: "none", scrollTrigger: { trigger: el, containerAnimation: slide, start: "left right", end: "right left", scrub: true } });
    });
    gsap.from("[data-card]", { y: 120, opacity: 0, duration: 1.1, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: root.current, start: "top 55%", toggleActions: "play none none reverse" } });
  }, { scope: root });

  // Pengguna keyboard: kartu yang mendapat fokus ikut digulir ke layar.
  const reveal = (el: HTMLElement) => {
    const st = trigger.current;
    if (!st || !el.matches(":focus-visible")) return;
    pin.current!.scrollLeft = 0;
    const max = track.current!.scrollWidth - window.innerWidth;
    const want = Math.min(max, Math.max(0, el.closest<HTMLElement>("[data-card]")!.offsetLeft - window.innerWidth * 0.3));
    scrollToY(st.start + (max ? want / max : 0) * (st.end - st.start));
  };

  return (
    <section ref={root} id="collection" aria-labelledby="collection-title" className="joy-layer">
      <div ref={pin} className="flex h-svh items-center overflow-hidden">
        <div ref={track} className="flex w-max items-center gap-[clamp(16px,2vw,32px)] px-(--gutter) will-change-transform">
          <div className="w-[min(78vw,30rem)] shrink-0 pr-[3vw]">
            <h2 id="collection-title" className="joy-display joy-h2">Pilih teman kecilmu</h2>
            <p className="joy-body mt-6 max-w-[34ch]">Untuk tas, kunci, tempat pensil, atau gantungan kosong di mejamu.</p>
          </div>
          {PRODUCTS.map((p, i) => (
            <div key={p.id} data-card className="shrink-0">
              <TiltCard className="h-[min(66svh,600px)] w-[min(74vw,46svh,400px)]">
                <button type="button" onClick={(e) => { e.currentTarget.blur(); openViewer(i); }} onFocus={(e) => reveal(e.currentTarget)} className="joy-tilt joy-glass group flex h-full w-full cursor-pointer flex-col rounded-[28px] p-6 text-left lg:p-7">
                  <span className="joy-tilt-lift relative block min-h-0 flex-1">
                    <span data-shot className="absolute inset-0 block">
                      <Image src={p.image} alt={`Gantungan kunci ${p.name}`} fill unoptimized sizes="400px" className="object-contain transition-transform duration-700 ease-out group-hover:scale-106" />
                    </span>
                  </span>
                  <span className="joy-display mt-4 block text-[clamp(1.5rem,2vw,2rem)]">{p.name}</span>
                  <span className="mt-2 block text-(--joy-soft)">{p.category}</span>
                  <span className="sr-only">Putar dalam 3D</span>
                </button>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
