"use client";
import type { PointerEvent, ReactNode } from "react";
import { motion, useSpring } from "framer-motion";
import { useReducedMotion } from "../hooks/use-media";

const SPRING = { stiffness: 180, damping: 18, mass: 0.6 };

/** Kartu yang miring halus mengikuti kursor (tidak aktif untuk sentuhan). */
export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, SPRING);
  const rotateY = useSpring(0, SPRING);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 16);
    rotateX.set(((e.clientY - r.top) / r.height - 0.5) * -12);
  };
  const leave = () => { rotateX.set(0); rotateY.set(0); };
  return (
    <div onPointerMove={move} onPointerLeave={leave} className={className} style={{ perspective: 900 }}>
      <motion.div className="joy-tilt h-full" style={{ rotateX, rotateY }}>{children}</motion.div>
    </div>
  );
}
