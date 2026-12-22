"use client";
import { useEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import type { Product } from "../lib/products";

export const DRACO_PATH = "/joy-in-life/draco/";
/** Semua model disamakan: tinggi 4,3 satuan dengan titik tengah di (0, 0). */
export const HEIGHT = 4.3;
/** Titik gantung untuk ayunan (bagian atas ring). */
export const PIVOT_Y = 2;

/**
 * "transmission" menggambar ulang seluruh adegan dan membuat kanvas transparan tampak hitam,
 * jadi bahan bening diganti lapisan tipis yang tetap memantulkan cahaya.
 */
function lighten(material: THREE.Material) {
  if (!(material instanceof THREE.MeshPhysicalMaterial) || material.transmission === 0) return;
  material.transmission = 0;
  material.transparent = true;
  material.opacity = 0.16;
  material.depthWrite = false;
}

/**
 * Logam datar yang memantulkan lampu studio bisa puluhan kali lebih terang dari putih.
 * Terangnya dibatasi tanpa mengubah warna, jadi emas tetap emas dan tidak menyilaukan.
 */
function limitGlare(shader: { fragmentShader: string }) {
  shader.fragmentShader = shader.fragmentShader.replace(
    "#include <opaque_fragment>",
    `outgoingLight *= min(1.0, 1.35 / max(max(outgoingLight.r, outgoingLight.g), max(outgoingLight.b, 0.001)));
     #include <opaque_fragment>`,
  );
}

function prepare(material: THREE.Material) {
  lighten(material);
  material.onBeforeCompile = limitGlare;
}

/** Memuat satu gantungan kunci. GLB dipakai dengan material bawaannya; depan menghadap +Z, ring di atas. */
export function KeychainModel({ url }: { url: string }) {
  const { scene } = useGLTF(url, DRACO_PATH);
  const gl = useThree((s) => s.gl);
  const camera = useThree((s) => s.camera);
  const world = useThree((s) => s.scene);
  const object = useMemo(() => {
    const object = scene.clone(true);
    const box = new THREE.Box3().setFromObject(object);
    const center = box.getCenter(new THREE.Vector3());
    const scale = HEIGHT / (box.max.y - box.min.y);
    object.scale.multiplyScalar(scale);
    object.position.sub(center).multiplyScalar(scale);
    object.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      [o.material].flat().forEach(prepare);
      o.raycast = () => {}; // sentuhan dicek lewat kotak sederhana di Charm, bukan ratusan ribu segitiga
    });
    return object;
  }, [scene]);
  // Siapkan shader sebelum model tampil supaya tidak ada sentakan saat pertama terlihat.
  useEffect(() => { void gl.compileAsync(object, camera, world); }, [gl, camera, world, object]);
  return <primitive object={object} dispose={null} />;
}

/** Bebaskan cache saat halaman ditinggalkan. */
export function releaseAssets(products: Product[]) {
  for (const p of products) useGLTF.clear([p.model, p.lite]);
}
