"use client";
import { useEffect, useRef, useState } from "react";

/** Jarak antarmata rantai dan simpangan terjauh dari garis lurus, dalam piksel. */
const PITCH = 15;
const SWAY = 15;

type Link = { x: number; y: number; angle: number };

/** Letakkan mata rantai di sepanjang jalur berkelok yang melewati semua titik (x sama, y berurutan). */
function layLinks(x: number, stops: number[]): Link[] {
  const links: Link[] = [];
  let walked = 0;
  for (let i = 0; i < stops.length - 1; i++) {
    const top = stops[i], length = stops[i + 1] - top;
    const side = i % 2 ? -1 : 1;
    // Dua gelombang dijumlahkan supaya lengkungnya tidak simetris seperti digambar mesin.
    const bend = (y: number) => {
      const s = (y - top) / length;
      return side * SWAY * (Math.sin(Math.PI * s) * 0.75 + Math.sin(Math.PI * 2 * s) * 0.45);
    };
    for (let y = top; y < top + length; y++) {
      const slope = bend(y + 1) - bend(y);
      walked += Math.hypot(1, slope);
      if (walked < PITCH) continue;
      walked -= PITCH;
      links.push({ x: x + bend(y), y, angle: (-Math.atan(slope) * 180) / Math.PI });
    }
  }
  return links;
}

/** Rantai emas yang menghubungkan ikon-ikon di dalam daftar induknya. */
export function GoldChain({ stops: selector }: { stops: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const [links, setLinks] = useState<Link[]>([]);

  useEffect(() => {
    const list = svg.current?.closest("ol");
    if (!list) return;
    const measure = () => {
      const tags = [...list.querySelectorAll<HTMLElement>(selector)];
      if (!tags[0]?.offsetParent) return; // belum atau sudah tidak tampil di halaman
      const middle = (el: HTMLElement) => el.offsetTop + el.offsetHeight / 2;
      setLinks(layLinks(tags[0].offsetWidth / 2, tags.map((el) => middle(el) + (el.offsetParent === list ? 0 : (el.offsetParent as HTMLElement).offsetTop))));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [selector]);

  // Mata rantai berselang-seling: yang menghadap depan dulu, lalu yang menyamping mengait di atasnya.
  const draw = (turned: boolean) =>
    links.map((l, i) => (i % 2 === 1) === turned && (
      <use key={i} href={turned ? "#joy-link-side" : "#joy-link-face"} transform={`translate(${l.x.toFixed(1)} ${l.y}) rotate(${l.angle.toFixed(1)})`} />
    ));

  return (
    <svg ref={svg} data-chain className="absolute inset-y-0 left-0 h-full w-19" aria-hidden>
      <defs>
        <linearGradient id="joy-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff0b5" />
          <stop offset=".28" stopColor="#e9b84f" />
          <stop offset=".62" stopColor="#a86f1c" />
          <stop offset="1" stopColor="#f0c768" />
        </linearGradient>
        <g id="joy-link-face" fill="none">
          <rect x="-5.5" y="-10.5" width="11" height="21" rx="5.5" stroke="#3d2606" strokeWidth="4.6" />
          <rect x="-5.5" y="-10.5" width="11" height="21" rx="5.5" stroke="url(#joy-gold)" strokeWidth="3.4" />
          <path d="M-6 4V-5A5.6 5.6 0 0 1-1-10.8" stroke="#fffbe6" strokeWidth=".9" strokeLinecap="round" />
        </g>
        <g id="joy-link-side" fill="none">
          <rect x="-2" y="-10.5" width="4" height="21" rx="2" stroke="#3d2606" strokeWidth="4.4" />
          <rect x="-2" y="-10.5" width="4" height="21" rx="2" stroke="url(#joy-gold)" strokeWidth="3.2" />
          <path d="M-2.3 6V-7" stroke="#fffbe6" strokeWidth=".9" strokeLinecap="round" />
        </g>
      </defs>
      {draw(false)}
      {draw(true)}
    </svg>
  );
}
