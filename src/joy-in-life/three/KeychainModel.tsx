"use client";
import { useEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { PRODUCTS } from "../lib/products";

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

/**
 * Plastik dan enamel: bagian terang dilandaikan sampai putih, jadi benda putih tetap punya lekuk
 * dan tidak ikut menyala seperti logam.
 */
function rollOff(shader: { fragmentShader: string }) {
  shader.fragmentShader = shader.fragmentShader.replace(
    "#include <opaque_fragment>",
    `float bright = max(max(outgoingLight.r, outgoingLight.g), max(outgoingLight.b, 0.001));
     if (bright > 0.55) outgoingLight *= (0.55 + 0.43 * (1.0 - exp((0.55 - bright) / 0.75))) / bright;
     #include <opaque_fragment>`,
  );
}

/** Bulu tidak mengilap: diredupkan, lalu bagian terangnya dilandaikan supaya helai bulu putih tetap terlihat dan tidak ikut menyala. */
function softenFur(shader: { fragmentShader: string }) {
  shader.fragmentShader = shader.fragmentShader.replace(
    "#include <opaque_fragment>",
    `outgoingLight *= vec3(0.88, 0.82, 0.76);
     float bright = max(max(outgoingLight.r, outgoingLight.g), max(outgoingLight.b, 0.001));
     if (bright > 0.45) outgoingLight *= (0.45 + 0.5 * (1.0 - exp((0.45 - bright) / 0.8))) / bright;
     #include <opaque_fragment>`,
  );
}

function prepare(material: THREE.Material) {
  lighten(material);
  const metal = material instanceof THREE.MeshStandardMaterial && material.metalness > 0.5;
  material.onBeforeCompile = material.name.startsWith("Bulu_") ? softenFur : metal ? limitGlare : rollOff;
}

/** Memuat satu gantungan kunci. GLB dipakai dengan material bawaannya; depan menghadap +Z, ring di atas. */
export function KeychainModel({ url, onReady }: { url: string; onReady?: () => void }) {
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
  useEffect(() => { void gl.compileAsync(object, camera, world).then(() => onReady?.()); }, [gl, camera, world, object, onReady]);
  return <primitive object={object} dispose={null} />;
}

/** Lupakan model yang gagal diunduh, supaya dicoba lagi saat dipilih kembali. */
export const forgetModel = (url: string) => useGLTF.clear(url);

/** Bebaskan cache saat halaman ditinggalkan. */
export function releaseAssets() {
  for (const { model, lite } of PRODUCTS.flatMap((p) => p.variants)) useGLTF.clear([model, lite]);
}
