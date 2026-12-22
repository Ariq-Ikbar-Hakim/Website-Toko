"use client";
import { useEffect, useMemo } from "react";
import { useGLTF, useTexture } from "@react-three/drei";
import * as THREE from "three";
import type { Product } from "../lib/products";

export const DRACO_PATH = "/joy-in-life/draco/";
/** Semua model disamakan: tinggi total 4,3 satuan, bagian bawah di y = -1,25. */
const HEIGHT = 4.3;
const BOTTOM = -1.25;
/** Titik gantung untuk ayunan (kira-kira di ring). */
export const PIVOT_Y = 2.9;
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";

function acrylicMaterial() {
  const m = new THREE.MeshPhysicalMaterial({
    color: "#0a0a0c", roughness: 0.04, metalness: 0,
    clearcoat: 0.5, clearcoatRoughness: 0.03,
    iridescence: 0.15, iridescenceIOR: 1.45, iridescenceThicknessMinimum: 160, iridescenceThicknessMaximum: 420,
    specularIntensity: 1, ior: 1.49,
    transparent: true, depthWrite: false, side: THREE.FrontSide,
  });
  // Akrilik bening hanya menambah pantulan cahaya, tidak menggelapkan yang di belakangnya.
  // Jauh lebih ringan daripada "transmission" yang menggambar ulang adegan.
  m.blending = THREE.CustomBlending;
  m.blendSrc = THREE.OneFactor;
  m.blendDst = THREE.OneFactor;
  m.blendSrcAlpha = THREE.ZeroFactor;
  m.blendDstAlpha = THREE.OneFactor;
  // Tepi akrilik asli tampak menyala karena cahaya merambat di dalamnya.
  m.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <emissivemap_fragment>",
      `#include <emissivemap_fragment>
       float rim = 1.0 - abs(dot(normalize(vViewPosition), normal));
       totalEmissiveRadiance += vec3(0.82, 0.9, 1.0) * (0.018 + 0.42 * rim * rim);`,
    ).replace(
      "#include <opaque_fragment>",
      // Muka datar cukup berkilap tipis supaya gambarnya selalu terbaca; tepinya tetap terang.
      `outgoingLight *= 0.2 + 0.8 * smoothstep(0.15, 0.6, rim);
       #include <opaque_fragment>`,
    );
  };
  return m;
}

const printMaterial = (map: THREE.Texture) =>
  new THREE.MeshPhysicalMaterial({
    map, alphaTest: 0.5, roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.15,
    emissive: "#ffffff", emissiveMap: map, emissiveIntensity: 0.2,
  });

/**
 * Memuat satu gantungan kunci. Mesh bernama Print_Front, Print_Back, Acrylic, dan Metal
 * mendapat material khusus; GLB lain dipakai apa adanya dengan material bawaannya.
 */
export function KeychainModel({ product }: { product: Product }) {
  const { scene } = useGLTF(product.model, DRACO_PATH);
  const [front, back] = useTexture([product.front ?? BLANK, product.back ?? product.front ?? BLANK]);

  const { object, materials } = useMemo(() => {
    const object = scene.clone(true);
    const b = new THREE.Box3().setFromObject(object);
    const scale = HEIGHT / (b.max.y - b.min.y);
    object.scale.multiplyScalar(scale);
    object.position.set(object.position.x, BOTTOM - b.min.y * scale, object.position.z);

    const maps = [front, back].map((source) => {
      const t = source.clone();
      t.flipY = false;
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      t.needsUpdate = true;
      return t;
    });
    const materials: Record<string, THREE.Material> = {
      Print_Front: printMaterial(maps[0]),
      Print_Back: printMaterial(maps[1]),
      Acrylic: acrylicMaterial(),
      Metal: new THREE.MeshStandardMaterial({ color: "#dfe2e8", metalness: 1, roughness: 0.16 }),
    };
    object.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      const m = materials[o.name];
      if (m) o.material = m;
      if (o.name === "Acrylic") o.renderOrder = 2;
    });
    return { object, materials: [...Object.values(materials), ...maps] };
  }, [scene, front, back]);

  useEffect(() => () => materials.forEach((m) => m.dispose()), [materials]);

  return <primitive object={object} dispose={null} />;
}

/** Bebaskan memori GPU dan cache saat halaman ditinggalkan. */
export function releaseAssets(products: Product[]) {
  for (const p of products) {
    useGLTF.clear(p.model);
    if (p.front) useTexture.clear([p.front, p.back ?? p.front]);
  }
}
