"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { GALLERY } from "../lib/products";
import { createStage, stage } from "../lib/stage";
import { fitCamera } from "./fit";
import { KeychainModel, releaseAssets } from "./KeychainModel";
import { SceneCanvas } from "./SceneCanvas";

function Swaying({ reduced, onReady }: { reduced: boolean; onReady: () => void }) {
  const root = useRef<THREE.Group>(null);
  useFrame(({ camera, size, clock }) => {
    fitCamera(camera, size);
    if (root.current && !reduced) root.current.rotation.y = Math.sin(clock.elapsedTime * 0.5) * 0.45;
  });
  return <group ref={root}><Suspense fallback={null}><KeychainModel url={GALLERY[0].look.model} onReady={onReady} /></Suspense></group>;
}

/** Layar kecil: satu gantungan yang menoleh pelan di bagian pembuka. Berhenti digambar begitu tergulir keluar layar. */
export default function HeroScene({ reduced, onReady }: { reduced: boolean; onReady: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(true);
  useEffect(() => {
    Object.assign(stage, createStage());
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting));
    observer.observe(box.current!);
    return () => { observer.disconnect(); releaseAssets(); };
  }, []);
  return (
    <div ref={box} className="absolute inset-0">
      <SceneCanvas simple distance={9} reduced={reduced} strong={false} idle={!seen}>
        <Swaying reduced={reduced} onReady={onReady} />
      </SceneCanvas>
    </div>
  );
}
