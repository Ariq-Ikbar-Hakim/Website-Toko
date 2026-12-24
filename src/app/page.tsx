import type { Metadata } from "next";
import { LandingPage } from "@/joy-in-life/LandingPage";

const title = "Joy In Life | Gantungan Kunci Premium";
const description = "Gantungan kunci logam warna-warni, pom pom balerina, dan boneka berbulu yang berdecit bunyi. Lihat koleksinya dalam 3D, lalu belanja di Shopee.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description, type: "website" },
};

export default function JoyInLifePage() {
  return <LandingPage />;
}
