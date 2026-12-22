import { STORES } from "../lib/products";

export function SiteHeader() {
  return (
    <header className="joy-header pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-(--gutter) py-5 text-(--joy-fg)">
      <a href="#top" className="joy-display pointer-events-auto py-2 text-xl">Joy In Life</a>
      <nav aria-label="Main" className="pointer-events-auto flex items-center gap-7 text-[0.95rem] font-medium">
        <a className="py-2 underline-offset-8 hover:underline max-sm:hidden" href="#collection">Collection</a>
        <a className="py-2 underline-offset-8 hover:underline max-sm:hidden" href="#why">Why us</a>
        <a className="border-b-2 border-current py-2" href={STORES.joyInLife.href} target="_blank" rel="noopener noreferrer">
          Shop<span className="sr-only"> on Shopee (opens in a new tab)</span>
        </a>
      </nav>
    </header>
  );
}
