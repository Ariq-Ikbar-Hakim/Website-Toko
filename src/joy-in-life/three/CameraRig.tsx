"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { stage } from "../lib/stage";
import { stepView, view } from "../lib/view";

/** Kamera mengejar pose dari GSAP dengan redaman, ditambah paralaks halus dari mouse. */
export function CameraRig({ reduced }: { reduced: boolean }) {
  const look = useRef(new THREE.Vector3(0, 0.3, 0));
  useFrame(({ camera, pointer }, delta) => {
    const dt = Math.min(delta, 1 / 20);
    const k = reduced ? 60 : 6;
    const { damp } = THREE.MathUtils;
    stepView(dt);
    const sway = reduced ? 0 : 1 - view.on;
    camera.position.set(
      damp(camera.position.x, stage.camera.x + pointer.x * 0.35 * sway, k, dt),
      damp(camera.position.y, stage.camera.y + pointer.y * 0.2 * sway, k, dt),
      damp(camera.position.z, stage.camera.z, k, dt),
    );
    look.current.set(
      damp(look.current.x, stage.target.x, k, dt),
      damp(look.current.y, stage.target.y, k, dt),
      damp(look.current.z, stage.target.z, k, dt),
    );
    camera.lookAt(look.current);
  });
  return null;
}
