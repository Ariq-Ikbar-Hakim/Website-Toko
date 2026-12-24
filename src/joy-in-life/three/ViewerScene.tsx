"use client";
import { Suspense, useCallback, useDeferredValue, useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Variant } from "../lib/products";
import { createStage, stage } from "../lib/stage";
import { stepView, view } from "../lib/view";
import { fitCamera } from "./fit";
import { KeychainModel, releaseAssets } from "./KeychainModel";
import { SceneCanvas } from "./SceneCanvas";

function Turntable({ look, light, reduced, onReady }: { look: Variant; light: boolean; reduced: boolean; onReady: (model: string) => void }) {
  const root = useRef<THREE.Group>(null);
  // Model lama tetap tampil sampai model berikutnya siap, jadi layar tidak kosong saat berganti.
  const shown = useDeferredValue(look);
  const ready = useCallback(() => onReady(shown.model), [onReady, shown]);
  useFrame(({ camera, size, clock }, delta) => {
    if (!root.current) return;
    stepView(Math.min(delta, 1 / 20));
    root.current.rotation.set(view.pitch, view.yaw, 0);
    root.current.position.y = reduced ? 0 : Math.sin(clock.elapsedTime * 0.9) * 0.05;
    fitCamera(camera, size);
  });
  return <group ref={root}><Suspense fallback={null}><KeychainModel url={light ? shown.lite : shown.model} onReady={ready} /></Suspense></group>;
}

/** Adegan halaman Lihat 3D: satu gantungan di tengah kanvasnya sendiri. */
export default function ViewerScene({ look, reduced, strong, simple, onReady }: { look: Variant; reduced: boolean; strong: boolean; simple: boolean; onReady: (model: string) => void }) {
  // HP yang kewalahan memakai model ringan, supaya memutarnya tetap mulus.
  const [light, setLight] = useState(false);
  useEffect(() => {
    Object.assign(stage, createStage(), { light: { x: 3, key: 0.7, accent: 0.4 } });
    return () => releaseAssets();
  }, []);
  return (
    <SceneCanvas distance={9} reduced={reduced} strong={strong} simple={simple} onStruggle={simple ? () => setLight(true) : undefined}>
      <Turntable look={look} light={light} reduced={reduced} onReady={onReady} />
    </SceneCanvas>
  );
}
