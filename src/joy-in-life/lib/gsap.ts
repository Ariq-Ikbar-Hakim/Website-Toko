import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  // Bilah alamat HP yang muncul-hilang tidak boleh menghitung ulang seluruh animasi.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** Animasi yang mengikuti guliran hanya untuk layar lebar; di HP halamannya bergulir biasa. */
export const WIDE = "(min-width: 1024px)";

export { gsap, ScrollTrigger, useGSAP };
