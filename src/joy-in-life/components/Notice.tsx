import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";

/** Halaman pesan singkat: alamat tidak ditemukan atau terjadi kesalahan. */
export function Notice({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <div className="joy">
      <div className="joy-backdrop" aria-hidden />
      <SiteHeader />
      <main className="joy-layer flex min-h-svh flex-col items-center justify-center px-(--gutter) py-24 text-center">
        <h1 className="joy-display text-[clamp(2.2rem,6vw,4.5rem)]">{title}</h1>
        <p className="joy-body mt-5 max-w-[42ch]">{text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3 max-sm:w-full max-sm:*:w-full">{children}</div>
      </main>
    </div>
  );
}
