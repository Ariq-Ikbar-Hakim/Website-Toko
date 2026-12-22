"use client";
import { useRef } from "react";
import { REVIEWS, type Review } from "../lib/content";
import { gsap, useGSAP } from "../lib/gsap";

function Card({ review }: { review: Review }) {
  return (
    <figure className="joy-review mr-5 flex w-[min(80vw,25rem)] shrink-0 flex-col justify-between rounded-[26px] p-7">
      <blockquote className="text-[1.15rem] leading-relaxed font-medium">{review.text}</blockquote>
      <figcaption className="mt-7 flex items-end justify-between gap-4 text-[0.95rem]">
        <span><span className="block font-bold">{review.name}</span><span className="text-(--joy-soft)">{review.product}</span></span>
        {review.sample && <span className="rounded-full border border-(--joy-accent) px-3 py-1 text-sm text-(--joy-accent)">Sample</span>}
      </figcaption>
    </figure>
  );
}

function Row({ items, reverse, speed }: { items: Review[]; reverse?: boolean; speed: string }) {
  // Isi satu baris harus lebih lebar dari layar, lalu digandakan supaya putarannya tidak terputus.
  const half = [...items, ...items];
  return (
    <div className="joy-marquee-row">
      <div className="joy-marquee" data-reverse={reverse} style={{ "--speed": speed } as React.CSSProperties}>
        <div className="flex">{half.map((r, i) => <div key={i} className="flex" aria-hidden={i >= items.length || undefined}><Card review={r} /></div>)}</div>
        <div className="flex" aria-hidden>{half.map((r, i) => <Card key={i} review={r} />)}</div>
      </div>
    </div>
  );
}

export function Reviews() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.from("[data-row]", { x: (i) => (i ? -160 : 160), opacity: 0, ease: "none", stagger: 0.1, scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 25%", scrub: 0.5 } });
  }, { scope: root });
  return (
    <section ref={root} id="reviews" aria-labelledby="reviews-title" className="joy-layer flex min-h-svh flex-col justify-center overflow-x-clip py-[14svh]">
      <h2 id="reviews-title" className="joy-display joy-h2 max-w-[12ch] px-(--gutter)">From our customers</h2>
      <div className="mt-[8svh] space-y-5">
        <div data-row><Row items={REVIEWS.slice(0, 3)} speed="52s" /></div>
        <div data-row><Row items={REVIEWS.slice(3)} speed="64s" reverse /></div>
      </div>
    </section>
  );
}
