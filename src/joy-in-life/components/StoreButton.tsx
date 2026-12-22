import { STORES } from "../lib/products";
import { ArrowIcon } from "./ArrowIcon";

export function StoreButton({ store, variant, label, className = "" }: { store: keyof typeof STORES; variant: "light" | "dark" | "line"; label?: string; className?: string }) {
  const s = STORES[store];
  return (
    <a href={s.href} target="_blank" rel="noopener noreferrer" className={`joy-btn joy-btn-${variant} ${className}`}>
      {label ?? s.label}
      <ArrowIcon external />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
