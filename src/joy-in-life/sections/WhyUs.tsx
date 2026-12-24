"use client";
import { useRef } from "react";
import { GoldChain } from "../components/GoldChain";
import { ReasonIcon } from "../components/ReasonIcon";
import { REASONS } from "../lib/content";
import { gsap, useGSAP, WIDE } from "../lib/gsap";

/** Linimasa berbentuk rantai emas: rantainya turun mengikuti scroll, tiap alasan tergantung padanya. */
export function WhyUs() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(WIDE, () => void gsap.fromTo("[data-chain]", { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", ease: "none", scrollTrigger: { trigger: "[data-list]", start: "top 70%", end: "bottom 60%", scrub: 0.4 } }));
    mm.add(`${WIDE} and (prefers-reduced-motion: no-preference)`, () => {
      gsap.utils.toArray<HTMLElement>("[data-reason]").forEach((el) => {
        const scrollTrigger = { trigger: el, start: "top 68%", toggleActions: "play none none reverse" };
        gsap.from(el.querySelector("[data-tag]"), { rotation: -38, scale: 0.4, opacity: 0, duration: 1.6, ease: "elastic.out(1, .45)", scrollTrigger });
        gsap.from(el.querySelectorAll("[data-copy]"), { x: 44, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, scrollTrigger });
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="why" aria-labelledby="why-title" className="joy-layer px-(--gutter) pt-[18svh] pb-[10svh] max-lg:py-12">
      <h2 id="why-title" className="joy-display joy-h2 max-w-[11ch] max-lg:max-w-none">Kenapa pilih kami</h2>
      <ol data-list className="relative mt-[12svh] max-w-2xl max-lg:mt-8">
        <li aria-hidden role="presentation"><GoldChain stops="[data-tag]" /></li>
        {REASONS.map((r) => (
          <li key={r.title} data-reason className="relative flex gap-7 pb-[24svh] last:pb-10 max-lg:gap-5 max-lg:pb-12 max-lg:last:pb-0 lg:gap-10">
            <span data-tag className="grid size-19 shrink-0 origin-top place-items-center rounded-full border border-white/25 bg-[#161616] text-(--joy-accent)">
              <ReasonIcon name={r.icon} />
            </span>
            <div>
              <h3 data-copy className="joy-display pt-3 text-[clamp(1.7rem,3vw,3rem)] max-lg:text-[1.35rem]">{r.title}</h3>
              <p data-copy className="joy-body mt-4 max-w-[36ch] max-lg:mt-2">{r.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
