import type { Metadata } from "next";
import Link from "next/link";
import { Notice } from "@/joy-in-life/components/Notice";

export const metadata: Metadata = { title: { absolute: "Halaman tidak ditemukan | Joy In Life" } };

export default function NotFound() {
  return (
    <Notice title="Halaman tidak ditemukan" text="Alamatnya mungkin salah ketik atau sudah berubah. Semua gantungan kunci tetap bisa dilihat dari sini.">
      <Link href="/" className="joy-btn joy-btn-light">Ke halaman utama</Link>
      <Link href="/lihat-3d" className="joy-btn joy-btn-glass">Lihat 3D</Link>
    </Notice>
  );
}
