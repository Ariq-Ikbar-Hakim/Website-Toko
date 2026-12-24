"use client";
import { Notice } from "@/joy-in-life/components/Notice";

/** Kalau ada kesalahan yang tidak terduga, pengunjung tetap punya jalan keluar. */
export default function ErrorPage() {
  return (
    <Notice title="Ada yang tidak beres" text="Halaman ini gagal ditampilkan. Coba muat ulang, atau kembali ke halaman utama.">
      <button type="button" onClick={() => window.location.reload()} className="joy-btn joy-btn-light">Muat ulang</button>
      {/* Tautan biasa supaya halamannya benar-benar dimulai dari awal. */}
      <a href="/" className="joy-btn joy-btn-glass">Ke halaman utama</a>
    </Notice>
  );
}
