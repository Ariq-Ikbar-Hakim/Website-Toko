"use client";
import { useCallback, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Bloom, DepthOfField, EffectComposer, ToneMapping } from "@react-three/postprocessing";
import { ToneMappingMode, type DepthOfFieldEffect } from "postprocessing";
import * as THREE from "three";
import { stage } from "../lib/stage";
import { ui } from "../lib/ui-store";

/**
 * DoF bawaan membuat kanvas jadi buram penuh, padahal judul hero ada di belakang kanvas.
 * Transparansi asli gambar dipertahankan supaya judul dan latar halaman tetap terlihat.
 */
function keepAlpha(effect: DepthOfFieldEffect) {
  const e = effect as unknown as { getFragmentShader(): string; setFragmentShader(s: string): void };
  e.setFragmentShader(e.getFragmentShader().replace("outputColor=result;", "outputColor=vec4(result.rgb,inputColor.a);"));
}

/** Bloom untuk kilau, dan depth of field (hanya perangkat kuat) yang fokusnya mengikuti produk. */
export function Effects({ depth, samples }: { depth: boolean; samples: number }) {
  const dof = useRef<DepthOfFieldEffect>(null);
  const attach = useCallback((effect: DepthOfFieldEffect | null) => {
    dof.current = effect;
    if (effect) keepAlpha(effect);
  }, []);
  const point = useRef(new THREE.Vector3());
  useFrame((_, delta) => {
    const effect = dof.current;
    if (!effect) return;
    const selected = ui.get().selected !== null;
    const z = selected ? 3.2 : stage.spread * 1.7;
    const p = point.current;
    p.set(selected ? -1.35 : stage.product.x, stage.target.y, THREE.MathUtils.damp(p.z, z, 4, Math.min(delta, 0.05)));
    effect.target = p;
    effect.bokehScale = THREE.MathUtils.damp(effect.bokehScale, selected ? 5 : 1 + stage.spread * 1.5, 4, Math.min(delta, 0.05));
  });
  const bloom = <Bloom mipmapBlur intensity={0.32} luminanceThreshold={1} luminanceSmoothing={0.25} />;
  const tone = <ToneMapping mode={ToneMappingMode.NEUTRAL} />;
  return depth ? (
    <EffectComposer multisampling={samples} enableNormalPass={false} stencilBuffer>
      <DepthOfField ref={attach} worldFocusRange={3.4} bokehScale={1} resolutionScale={0.5} />
      {bloom}
      {tone}
    </EffectComposer>
  ) : (
    <EffectComposer multisampling={samples} enableNormalPass={false} stencilBuffer>
      {bloom}
      {tone}
    </EffectComposer>
  );
}
