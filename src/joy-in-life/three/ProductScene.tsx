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
import { DRACO_PATH, releaseAssets } from "./KeychainModel";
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
    ref.current?.position.set(stage.product.x, stage.product.y - 1.62 * stage.product.scale, 0);
  });
  return <group ref={ref}>{active && <ContactShadows opacity={tall ? 0.5 : 1} scale={7} blur={1.5} far={2.4} resolution={256} color="#4d0f0f" />}</group>;
}

type Props = { eventSource: RefObject<HTMLElement | null>; tall: boolean; reduced: boolean; strong: boolean };

/** Satu kanvas tetap di belakang seluruh halaman; semua bagian berbagi adegan ini. */
export default function ProductScene({ eventSource, tall, reduced, strong }: Props) {
  const loadAll = useUi((s) => s.loadAll);
  const [level, setLevel] = useState(strong ? 2 : 1); // 2 = penuh, 1 = tanpa DoF, 0 = paling ringan
  const dpr = [1, 1.5, 1.75][level];

  useEffect(() => () => { releaseAssets(PRODUCTS); releaseGlow(); }, []);

  return (
    <Canvas
      eventSource={eventSource as RefObject<HTMLElement>}
      eventPrefix="client"
      dpr={[1, dpr]}
      camera={{ fov: 30, near: 0.1, far: 40, position: [0, 0.3, tall ? 13 : 10] }}
      gl={{ alpha: true, antialias: false, stencil: false, powerPreference: "high-performance" }}
      aria-hidden
    >
      <PerformanceMonitor onDecline={() => setLevel((l) => Math.max(0, l - 1))} flipflops={3} />
      <CameraRig reduced={reduced} />
      <Particles count={level === 2 ? 150 : 70} reduced={reduced} />
      <Suspense fallback={null}>
        <Lighting reduced={reduced} />
      </Suspense>
      {PRODUCTS.map((p, i) => (i === 0 || loadAll) && (
        <Charm key={p.id} product={p} index={i} count={PRODUCTS.length} tall={tall} reduced={reduced} />
      ))}
      <FloorShadow tall={tall} />
      <Effects depth={level === 2} samples={level === 0 ? 0 : 4} />
    </Canvas>
  );
}
