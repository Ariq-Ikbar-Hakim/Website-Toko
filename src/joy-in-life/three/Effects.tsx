"use client";
import { Bloom, EffectComposer, ToneMapping } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";

/** Bloom untuk kilau logam. */
export function Effects({ samples }: { samples: number }) {
  return (
    <EffectComposer multisampling={samples} enableNormalPass={false} stencilBuffer>
      <Bloom mipmapBlur intensity={0.32} luminanceThreshold={1} luminanceSmoothing={0.25} />
      <ToneMapping mode={ToneMappingMode.NEUTRAL} />
    </EffectComposer>
  );
}
