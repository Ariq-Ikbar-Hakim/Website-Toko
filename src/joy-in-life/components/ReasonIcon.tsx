"use client";
import { motion } from "framer-motion";

const PATHS = {
  gem: ["M6 5h12l4 6-10 10L2 11Z", "M2 11h20", "M9 5 7.5 11 12 21l4.5-10L15 5"],
  hand: ["M12 21s-8-4.6-8-10.6A4.4 4.4 0 0 1 12 8a4.4 4.4 0 0 1 8 2.4C20 16.4 12 21 12 21Z", "M8.5 12.5l2.5 2.5 4.5-4.5"],
  parcel: ["M3 8l9-5 9 5v8.5l-9 5-9-5Z", "M3 8l9 5 9-5", "M12 13v8.5", "M7.5 5.5l9 5"],
  shield: ["M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6Z", "M8.5 11.8l2.5 2.5 4.5-5"],
};

/** Ikon garis yang seolah digambar tangan saat masuk layar. */
export function ReasonIcon({ name }: { name: keyof typeof PATHS }) {
  return (
    <motion.svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden
      initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.9 }} transition={{ staggerChildren: 0.25, delayChildren: 0.15 }}>
      {PATHS[name].map((d) => (
        <motion.path key={d} d={d} variants={{ hidden: { pathLength: 0, opacity: 0 }, shown: { pathLength: 1, opacity: 1, transition: { pathLength: { duration: 0.9, ease: "easeInOut" }, opacity: { duration: 0.01 } } } }} />
      ))}
    </motion.svg>
  );
}
