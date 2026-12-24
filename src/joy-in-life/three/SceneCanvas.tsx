"use client";
import { Suspense, useEffect, useState, type ReactNode, type RefObject } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { NeutralToneMapping } from "three";
import { Effects } from "./Effects";
import { Lighting } from "./Lighting";
import { Particles } from "./Particles";

/** Titik gambar per frame untuk tiap tingkat kualitas, jadi layar besar tidak otomatis lebih berat. */
const PIXELS = [1.1e6, 1.9e6, 3e6];
/** Versi sederhana untuk HP: layarnya kecil dan rapat, jadi cukup lebih sedikit titik. */
const SIMPLE_PIXELS = [0.45e6, 0.9e6, 1.3e6];
const SAMPLES = [0, 2, 4];

/** Ketajaman kanvas mengikuti ukuran layar dan kemampuan perangkat. */
function useResolution(level: number, pixels: number[]) {
  const [area, setArea] = useState(() => window.innerWidth * window.innerHeight);
  useEffect(() => {
    const measure = () => setArea(window.innerWidth * window.innerHeight);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const wanted = Math.round(Math.sqrt(pixels[level] / area) * 4) / 4;
  return Math.max(0.75, Math.min(wanted, 2, window.devicePixelRatio));
}

type Props = {
  children: ReactNode;
  distance: number;
  reduced: boolean;
  strong: boolean;
  idle?: boolean;
  /** Tanpa partikel dan bloom: digambar langsung ke layar, jauh lebih ringan untuk HP. */
  simple?: boolean;
  /** Perangkat masih kewalahan di kualitas terendah. */
  onStruggle?: () => void;
  eventSource?: RefObject<HTMLElement | null>;
};

/** Kanvas, cahaya, dan pengatur kualitas yang dipakai halaman utama maupun halaman Lihat 3D. */
export function SceneCanvas({ children, distance, reduced, strong, idle = false, simple = false, onStruggle, eventSource }: Props) {
  const [level, setLevel] = useState(1); // mulai ringan; naik hanya kalau perangkatnya sanggup
  const dpr = useResolution(level, simple ? SIMPLE_PIXELS : PIXELS);
  const lower = () => {
    if (level === 0) onStruggle?.();
    setLevel((l) => Math.max(0, l - 1));
  };
  return (
    <Canvas
      key={simple ? "simple" : "full"}
      eventSource={eventSource as RefObject<HTMLElement> | undefined}
      eventPrefix={eventSource ? "client" : undefined}
      dpr={dpr}
      frameloop={idle ? "never" : "always"}
      camera={{ fov: 30, near: 0.1, far: 40, position: [0, 0.3, distance] }}
      gl={{ alpha: true, antialias: simple, stencil: false, powerPreference: "high-performance", ...(simple && { toneMapping: NeutralToneMapping }) }}
      aria-hidden
    >
      <PerformanceMonitor
        bounds={(hz) => (hz > 100 ? [55, 90] : [45, 57])} flipflops={2}
        onDecline={lower} onFallback={lower} onIncline={() => setLevel((l) => Math.min(strong || simple ? 2 : 1, l + 1))}
      />
      {!simple && <Particles count={strong ? 110 : 60} reduced={reduced} />}
      <Suspense fallback={null}>
        <Lighting reduced={reduced} />
      </Suspense>
      {children}
      {!simple && <Effects samples={SAMPLES[level]} />}
    </Canvas>
  );
}
