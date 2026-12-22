import type { Metadata } from "next";
import localFont from "next/font/local";
import { LandingPage } from "@/joy-in-life/LandingPage";
import "@/joy-in-life/joy.css";

// Hanya potongan huruf latin yang disimpan. Lewat next/font/google, seluruh huruf Jepangnya (5 MB) ikut diunduh.
const kaisei = localFont({
  src: [
    { path: "../joy-in-life/assets/fonts/kaisei-tokumin-700.woff2", weight: "700" },
    { path: "../joy-in-life/assets/fonts/kaisei-tokumin-800.woff2", weight: "800" },
  ],
  variable: "--font-kaisei",
  adjustFontFallback: "Times New Roman",
});
const zen = localFont({
  src: [
    { path: "../joy-in-life/assets/fonts/zen-kaku-gothic-new-400.woff2", weight: "400" },
    { path: "../joy-in-life/assets/fonts/zen-kaku-gothic-new-500.woff2", weight: "500" },
    { path: "../joy-in-life/assets/fonts/zen-kaku-gothic-new-700.woff2", weight: "700" },
  ],
  variable: "--font-zen",
});

const title = "Joy In Life | Gantungan Kunci Premium";
const description = "Gantungan kunci logam warna-warni dengan hiasan ceri, kucing, bunga, kupu-kupu, dan laut. Lihat koleksinya dalam 3D, lalu belanja di Shopee.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description, type: "website" },
};

export default function JoyInLifePage() {
  return <div className={`${kaisei.variable} ${zen.variable}`}><LandingPage /></div>;
}
