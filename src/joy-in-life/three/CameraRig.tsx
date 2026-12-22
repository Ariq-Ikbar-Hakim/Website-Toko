"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { stage } from "../lib/stage";
import { ui } from "../lib/ui-store";

/** Kamera mengejar pose dari GSAP dengan redaman, ditambah paralaks halus dari mouse. */
export function CameraRig({ reduced }: { reduced: boolean }) {
  const look = useRef(new THREE.Vector3(0, 0.3, 0));
  const focus = useRef(0);
  useFrame(({ camera, pointer }, delta) => {
    const dt = Math.min(delta, 1 / 20);
    const k = reduced ? 60 : 6;
    const { damp } = THREE.MathUtils;
    focus.current = damp(focus.current, ui.get().selected === null ? 0 : 1, 3.5, dt);
    const px = reduced ? 0 : pointer.x * 0.35;
    const py = reduced ? 0 : pointer.y * 0.2;
    camera.position.set(
      damp(camera.position.x, stage.camera.x + px, k, dt),
      damp(camera.position.y, stage.camera.y * (1 - focus.current) + py, k, dt),
      damp(camera.position.z, stage.camera.z - focus.current * 1.6, k, dt),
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
