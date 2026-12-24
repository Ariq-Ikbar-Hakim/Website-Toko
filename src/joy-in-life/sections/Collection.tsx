"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { TiltCard } from "../components/TiltCard";
import { gsap, type ScrollTrigger, useGSAP, WIDE } from "../lib/gsap";
import { ITEMS } from "../lib/products";
import { scrollToY } from "../lib/stage";

export function Collection() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);

  useGSAP(() => void gsap.matchMedia().add(WIDE, () => {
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
    return () => { trigger.current = null; };
  }), { scope: root });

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
    <section ref={root} id="collection" aria-label="Koleksi" className="joy-layer max-lg:py-12">
      <div className="px-(--gutter) lg:hidden">
        <h2 className="joy-display joy-h2">Pilih teman kecilmu</h2>
        <p className="joy-body mt-3 max-w-[34ch]">Untuk tas, kunci, tempat pensil, atau gantungan kosong di mejamu.</p>
      </div>
      <div ref={pin} className="flex h-svh items-center overflow-hidden joy-swipe max-lg:mt-6 max-lg:h-auto max-lg:overflow-x-auto">
        <div ref={track} className="flex w-max items-center gap-[clamp(16px,2vw,32px)] px-(--gutter) lg:will-change-transform">
          <div className="w-[min(78vw,30rem)] shrink-0 pr-[3vw] max-lg:hidden">
            <h2 className="joy-display joy-h2">Pilih teman kecilmu</h2>
            <p className="joy-body mt-6 max-w-[34ch]">Untuk tas, kunci, tempat pensil, atau gantungan kosong di mejamu.</p>
          </div>
          {ITEMS.map((p) => (
            <div key={p.href} data-card className="shrink-0 max-lg:snap-center">
              <TiltCard className="h-[min(66svh,600px)] w-[min(74vw,46svh,400px)] max-lg:h-[min(104vw,410px)] max-lg:w-[min(72vw,290px)]">
                <Link href={p.href} prefetch={false} draggable={false} onFocus={(e) => reveal(e.currentTarget)} className="joy-tilt joy-glass group flex h-full w-full cursor-pointer flex-col rounded-[28px] p-6 max-lg:rounded-3xl max-lg:p-5 text-left lg:p-7">
                  <span className="joy-tilt-lift relative block min-h-0 flex-1">
                    <span data-shot className="absolute inset-0 block">
                      <Image src={p.look.image} alt={`${p.line} ${p.name}`} fill unoptimized sizes="400px" className="object-contain transition-transform duration-700 ease-out group-hover:scale-106" />
                    </span>
                  </span>
                  <span className={`joy-display mt-4 block ${p.name.length > 65 ? "text-[1rem] leading-snug!" : p.name.length > 24 ? "text-[1.2rem] leading-snug!" : "text-[clamp(1.5rem,2vw,2rem)]"}`}>{p.name}</span>
                  <span className="mt-3 flex items-center justify-between gap-3">
                    <span className="text-(--joy-soft)">{p.line}</span>
                    <span className="shrink-0 rounded-full border border-white/25 px-4 py-2 text-[0.95rem] font-medium transition-colors group-hover:border-white group-hover:bg-white group-hover:text-[#050505]">Lihat 3D</span>
                  </span>
                </Link>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-7 px-(--gutter) lg:hidden"><Link href="/lihat-3d" className="joy-btn joy-btn-glass max-sm:w-full">Lihat semua dalam 3D</Link></div>
    </section>
  );
}
