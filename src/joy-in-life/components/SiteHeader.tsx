import { STORES } from "../lib/products";

export function SiteHeader() {
  return (
    <header className="joy-header pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-(--gutter) py-5 text-(--joy-fg)">
      <a href="#top" className="joy-display pointer-events-auto py-2 text-xl">Joy In Life</a>
      <nav aria-label="Utama" className="pointer-events-auto flex items-center gap-7 text-[0.95rem] font-medium">
        <a className="py-2 underline-offset-8 hover:underline max-sm:hidden" href="#collection">Koleksi</a>
        <a className="py-2 underline-offset-8 hover:underline max-sm:hidden" href="#putar">Lihat 3D</a>
        <a className="py-2 underline-offset-8 hover:underline max-sm:hidden" href="#why">Keunggulan</a>
        <a className="border-b-2 border-current py-2" href={STORES.joyInLife.href} target="_blank" rel="noopener noreferrer">
          Belanja<span className="sr-only"> di Shopee (membuka tab baru)</span>
        </a>
      </nav>
    </header>
  );
}
