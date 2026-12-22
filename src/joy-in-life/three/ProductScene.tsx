"use client";
import { Suspense, useEffect, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, PerformanceMonitor, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { PRODUCTS } from "../lib/products";
import { stage } from "../lib/stage";
import { useUi } from "../lib/ui-store";
import { CameraRig } from "./CameraRig";
import { Charm } from "./Charm";
import { Effects } from "./Effects";
import { DRACO_PATH, HEIGHT, releaseAssets } from "./KeychainModel";
import { Lighting } from "./Lighting";
import { Particles } from "./Particles";
import { releaseGlow } from "./textures";

useGLTF.preload(PRODUCTS[0].model, DRACO_PATH);

/** Bayangan kontak di lantai bawah produk; hanya digambar saat latarnya cukup terang untuk menampakkannya. */
function FloorShadow({ tall }: { tall: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const [active, setActive] = useState(false);
  useFrame(({ gl }) => {
    // EffectComposer mematikan autoClear; tanpa ini bayangan dari frame sebelumnya menumpuk.
    gl.autoClear = true;
    if (stage.shadow > 0.02 !== active) setActive(stage.shadow > 0.02);
    ref.current?.position.set(stage.product.x, stage.product.y - (HEIGHT / 2 + 0.2) * stage.product.scale, 0);
  });
  return <group ref={ref}>{active && <ContactShadows opacity={tall ? 0.5 : 1} scale={7} blur={1.5} far={2.4} resolution={256} color="#4d0f0f" />}</group>;
}

type Props = { eventSource: RefObject<HTMLElement | null>; tall: boolean; reduced: boolean; strong: boolean };

/** Titik gambar per frame untuk tiap tingkat kualitas, jadi layar besar tidak otomatis lebih berat. */
const PIXELS = [1.1e6, 1.9e6, 3e6];
const SAMPLES = [0, 2, 4];

/** Ketajaman kanvas mengikuti ukuran layar dan kemampuan perangkat. */
function useResolution(level: number) {
  const [area, setArea] = useState(() => window.innerWidth * window.innerHeight);
  useEffect(() => {
    const measure = () => setArea(window.innerWidth * window.innerHeight);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const wanted = Math.round(Math.sqrt(PIXELS[level] / area) * 4) / 4;
  return Math.max(0.75, Math.min(wanted, 2, window.devicePixelRatio));
}

/** Satu kanvas tetap di belakang seluruh halaman; semua bagian berbagi adegan ini. */
export default function ProductScene({ eventSource, tall, reduced, strong }: Props) {
  const loadAll = useUi((s) => s.loadAll);
  const idle = useUi((s) => s.idle);
  const [level, setLevel] = useState(1); // mulai ringan; naik hanya kalau perangkatnya sanggup
  const dpr = useResolution(level);
  const lower = () => setLevel((l) => Math.max(0, l - 1));

  useEffect(() => () => { releaseAssets(PRODUCTS); releaseGlow(); }, []);

  return (
    <Canvas
      eventSource={eventSource as RefObject<HTMLElement>}
      eventPrefix="client"
      dpr={dpr}
      frameloop={idle ? "never" : "always"}
      camera={{ fov: 30, near: 0.1, far: 40, position: [0, 0.3, tall ? 13 : 10] }}
      gl={{ alpha: true, antialias: false, stencil: false, powerPreference: "high-performance" }}
      aria-hidden
    >
      <PerformanceMonitor
        bounds={(hz) => (hz > 100 ? [55, 90] : [45, 57])} flipflops={2}
        onDecline={lower} onFallback={lower} onIncline={() => setLevel((l) => Math.min(strong ? 2 : 1, l + 1))}
      />
      <CameraRig reduced={reduced} />
      <Particles count={strong ? 110 : 60} reduced={reduced} />
      <Suspense fallback={null}>
        <Lighting reduced={reduced} />
      </Suspense>
      {PRODUCTS.map((p, i) => (i === 0 || loadAll) && (
        <Charm key={p.id} product={p} index={i} count={PRODUCTS.length} tall={tall} reduced={reduced} />
      ))}
      <FloorShadow tall={tall} />
      <Effects samples={SAMPLES[level]} />
    </Canvas>
  );
}
