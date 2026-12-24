import Link from "next/link";
import { STORES } from "../lib/products";

export function SiteHeader() {
  return (
    <header className="joy-header pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-(--gutter) py-5 text-(--joy-fg)">
      <Link href="/#top" className="joy-display pointer-events-auto py-2 text-xl whitespace-nowrap">Joy In Life</Link>
      <nav aria-label="Utama" className="pointer-events-auto flex items-center gap-5 sm:gap-7 text-[0.95rem] font-medium">
        <Link className="py-2 underline-offset-8 hover:underline max-sm:hidden" href="/#collection">Koleksi</Link>
        <Link className="py-2 underline-offset-8 hover:underline" href="/lihat-3d">Lihat 3D</Link>
        <Link className="py-2 underline-offset-8 hover:underline max-sm:hidden" href="/#why">Keunggulan</Link>
        <a className="border-b-2 border-current py-2" href={STORES.joyInLife.href} target="_blank" rel="noopener noreferrer">
          Belanja<span className="sr-only"> di Shopee (membuka tab baru)</span>
        </a>
      </nav>
    </header>
  );
}
