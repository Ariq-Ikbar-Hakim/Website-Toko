"use client";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { GALLERY } from "../lib/products";
import { stage } from "../lib/stage";
import { useUi } from "../lib/ui-store";
import { CameraRig } from "./CameraRig";
import { Charm } from "./Charm";
import { DRACO_PATH, HEIGHT, releaseAssets } from "./KeychainModel";
import { SceneCanvas } from "./SceneCanvas";
import { releaseGlow } from "./textures";

useGLTF.preload(GALLERY[0].look.model, DRACO_PATH);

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

type Props = { eventSource: RefObject<HTMLElement | null>; tall: boolean; reduced: boolean; strong: boolean; onOpen: (index: number) => void };

/** Satu kanvas tetap di belakang seluruh halaman utama; semua bagian berbagi adegan ini. */
export default function ProductScene({ eventSource, tall, reduced, strong, onOpen }: Props) {
  // Gantungan disiapkan satu per satu setelah yang utama tampil, jadi tidak ada sendatan saat digulir ke galeri.
  const [mounted, setMounted] = useState(1);
  const onWarm = useCallback((index: number) => {
    if (index === 0) GALLERY.slice(1).forEach((item) => useGLTF.preload(item.look.lite, DRACO_PATH));
    setMounted((n) => Math.max(n, index + 2));
  }, []);
  const idle = useUi((s) => s.idle);

  useEffect(() => () => { releaseAssets(); releaseGlow(); }, []);

  return (
    <SceneCanvas eventSource={eventSource} distance={tall ? 13 : 10} reduced={reduced} strong={strong} idle={idle && mounted > GALLERY.length}>
      <CameraRig reduced={reduced} />
      {GALLERY.slice(0, mounted).map((item, i) => (
        <Charm key={item.look.id} look={item.look} index={i} count={GALLERY.length} tall={tall} reduced={reduced} onOpen={onOpen} onWarm={onWarm} />
      ))}
      <FloorShadow tall={tall} />
    </SceneCanvas>
  );
}
