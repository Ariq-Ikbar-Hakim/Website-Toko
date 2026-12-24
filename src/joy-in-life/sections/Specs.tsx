"use client";
import { useRef } from "react";
import { SPECS } from "../lib/content";
import { gsap, useGSAP, WIDE } from "../lib/gsap";

/** Layar lebar: dipaku di layar; tiap spesifikasi punya sudut kamera sendiri (lihat animations/director.ts). HP: daftar biasa. */
export function Specs() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  useGSAP(() => void gsap.matchMedia().add(WIDE, () => {
    const items = gsap.utils.toArray<HTMLElement>("[data-spec]");
    const texts = gsap.utils.toArray<HTMLElement>("[data-spec-text]");
    const marks = gsap.utils.toArray<HTMLElement>("[data-mark]");
    const list = root.current!.querySelector("[data-list]");
    const rest = (i: number) => ((items.length - 1 - i) / items.length) * 100;
    const tl = gsap.timeline({
      defaults: { ease: "power2.out" },
      scrollTrigger: { trigger: pin.current, start: "top top", end: "+=460%", pin: true, scrub: 0.5, anticipatePin: 1 },
    });
    items.forEach((el, i) => {
      tl.fromTo(el, { yPercent: 115 }, { yPercent: 0, duration: 0.45 }, i)
        .fromTo(texts[i], { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.35 }, i + 0.15)
        .fromTo(marks[i], { scaleX: 0 }, { scaleX: 1, duration: 0.45 }, i);
      if (i < items.length - 1) {
        tl.to(el, { color: "rgba(255,255,255,.3)", duration: 0.3 }, i + 0.9)
          .to(marks[i], { scaleX: 0, transformOrigin: "right", duration: 0.3 }, i + 0.9)
          .to(texts[i], { opacity: 0, y: -18, duration: 0.25 }, i + 0.82);
      }
    });
    // Daftar naik satu baris tiap kali, jadi baris yang aktif selalu tepat di atas keterangannya.
    gsap.set(list, { yPercent: rest(0) });
    for (let i = 1; i < items.length; i++) tl.to(list, { yPercent: rest(i), duration: 0.5, ease: "power2.inOut" }, i - 0.1);
    tl.to({}, { duration: 0.6 });
  }), { scope: root });

  return (
    <section ref={root} id="specs" aria-labelledby="specs-title" className="joy-layer">
      <h2 id="specs-title" className="sr-only">Detail gantungan kunci</h2>
      <dl className="px-(--gutter) py-10 sm:grid sm:grid-cols-2 sm:gap-x-10 lg:hidden">
        {SPECS.map((s) => (
          <div key={s.title} className="border-t border-white/12 py-5">
            <dt className="joy-display text-[1.35rem]">{s.title}</dt>
            <dd className="joy-body mt-2">{s.text}</dd>
          </div>
        ))}
      </dl>
      <div ref={pin} className="flex h-svh max-lg:hidden flex-col justify-end px-(--gutter) pb-[max(36px,9svh)]">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(5,5,5,.96)_34%,transparent_68%)] lg:bg-[linear-gradient(100deg,rgba(5,5,5,.88)_18%,transparent_58%)]" />
        <ul data-list className="joy-display text-[clamp(1.7rem,min(4.3vw,7.4svh),4.6rem)] leading-[1.1]">
          {SPECS.map((s) => (
            <li key={s.title}>
              <span className="relative inline-block overflow-hidden pr-[.1em] pb-[.2em]">
                <span data-spec className="block">{s.title}</span>
                <span data-mark aria-hidden className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-(--joy-accent)" />
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-6 grid max-w-[38ch] lg:mt-8">
          {SPECS.map((s) => <p key={s.title} data-spec-text className="joy-body col-start-1 row-start-1 min-h-[3.4em]">{s.text}</p>)}
        </div>
      </div>
    </section>
  );
}
