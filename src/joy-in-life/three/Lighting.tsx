"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";
import { stage } from "../lib/stage";

/** HDRI studio untuk pantulan, satu lampu utama yang menyapu produk, satu aksen koral dari belakang
 * (meredup perlahan, supaya gantungan yang lewat di dekatnya tidak ikut berwarna koral). */
export function Lighting({ reduced }: { reduced: boolean }) {
  const key = useRef<THREE.SpotLight>(null);
  const accent = useRef<THREE.PointLight>(null);
  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 1 / 20);
    const { damp } = THREE.MathUtils;
    const t = reduced ? 0 : clock.elapsedTime;
    if (key.current) {
      key.current.position.x = damp(key.current.position.x, stage.light.x + Math.sin(t * 0.5) * 0.8, 4, dt);
      key.current.intensity = damp(key.current.intensity, stage.light.key * 0.8, 4, dt);
    }
    if (accent.current) {
      accent.current.position.x = Math.sin(t * 0.35) * 3;
      accent.current.intensity = damp(accent.current.intensity, stage.light.accent * 8, 4, dt);
    }
  });
  return (
    <>
      <Environment files="/joy-in-life/hdri/studio_small_03.hdr" environmentIntensity={0.88} />
      <spotLight ref={key} position={[3, 5, 7]} angle={0.5} penumbra={1} decay={0} intensity={0} />
      <pointLight ref={accent} position={[0, 1, -2.5]} decay={1} color="#ff5c5c" intensity={0} />
    </>
  );
}
