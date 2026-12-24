import type { Metadata } from "next";
import { ViewerPage } from "@/joy-in-life/ViewerPage";

const title = "Lihat 3D | Joy In Life";
const description = "Putar setiap gantungan kunci Joy In Life dalam 3D: tampak depan, tampak belakang, dan semua pilihan warnanya.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description, type: "website" },
};

/** Pilihan produk dibaca dari alamat, jadi halamannya dirender sesuai alamat yang dibuka. */
export const dynamic = "force-dynamic";

export default function Lihat3DPage() {
  return <ViewerPage />;
}
