"use client";
import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useReducedMotion } from "../hooks/use-media";
import { useWebGL } from "../hooks/use-webgl";
import { GALLERY } from "../lib/products";
import { SceneBoundary } from "./SceneBoundary";

const HeroScene = dynamic(() => import("../three/HeroScene"), { ssr: false });

/** Foto tampil seketika, lalu berganti halus ke model 3D begitu siap. */
export function HeroKeychain() {
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();
  const webgl = useWebGL();
  const onReady = useCallback(() => setReady(true), []);
  const fade = "absolute inset-0 transition-opacity duration-700";
  return (
    <>
      <div className={`${fade} ${ready ? "opacity-0" : ""}`}>
        <Image src={GALLERY[0].look.image} alt="" fill preload unoptimized className="object-contain py-[2%]" />
      </div>
      {webgl && (
        <SceneBoundary fallback={null} onFail={() => setReady(false)}>
          <div className={`${fade} ${ready ? "" : "opacity-0"}`}><HeroScene reduced={reduced} onReady={onReady} /></div>
        </SceneBoundary>
      )}
    </>
  );
}
