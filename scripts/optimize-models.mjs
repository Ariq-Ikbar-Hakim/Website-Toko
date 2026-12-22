/**
 * Meringankan model GLB untuk website: menggabungkan bagian berbahan sama,
 * mengurangi segitiga yang tidak terlihat bedanya, lalu mengompres dengan DRACO.
 * Tiap model menghasilkan dua berkas: versi penuh (models/) untuk gantungan utama,
 * dan versi ringan (models/ringan/) untuk saat banyak gantungan tampil bersama.
 * Pakai: node scripts/optimize-models.mjs <folder-asal>
 */
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { dedup, draco, flatten, join, prune, simplifyPrimitive, weld } from "@gltf-transform/functions";
import draco3d from "draco3dgltf";
import { MeshoptSimplifier } from "meshoptimizer";

const from = process.argv[2];
const to = path.resolve("public/joy-in-life/models");
if (!from) throw new Error("Sebutkan folder asal model GLB.");
await mkdir(path.join(to, "ringan"), { recursive: true });
await MeshoptSimplifier.ready;

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
  "draco3d.encoder": await draco3d.createEncoderModule(),
  "draco3d.decoder": await draco3d.createDecoderModule(),
});
const count = (p) => (p.getIndices()?.getCount() ?? p.getAttribute("POSITION").getCount()) / 3;
const parts = (doc) => doc.getRoot().listMeshes().flatMap((m) => m.listPrimitives());
const triangles = (doc) => parts(doc).reduce((n, p) => n + count(p), 0);

/** Hanya bagian yang sangat padat. Ring (sekitar 7.100 segitiga) dan rantai dibiarkan utuh supaya pantulannya tetap mulus. */
const simplifyDense = (min, max, ratio, error) => (doc) => {
  for (const p of parts(doc)) {
    if (count(p) > min && count(p) < max) simplifyPrimitive(p, { simplifier: MeshoptSimplifier, ratio, error });
  }
};

/** Lapisan pernis menambah hitungan cahaya kedua per titik; dari jauh bedanya tidak terlihat. */
const dropClearcoat = (doc) => {
  for (const m of doc.getRoot().listMaterials()) m.setExtension("KHR_materials_clearcoat", null);
};

const VERSIONS = [
  { dir: "", steps: [simplifyDense(7500, Infinity, 0.35, 0.001)] },
  { dir: "ringan", steps: [simplifyDense(7500, Infinity, 0.08, 0.006), simplifyDense(1000, 7000, 0.3, 0.0015), dropClearcoat] },
];

for (const file of (await readdir(from)).filter((f) => f.endsWith(".glb"))) {
  for (const { dir, steps } of VERSIONS) {
    const doc = await io.read(path.join(from, file));
    const before = triangles(doc);
    await doc.transform(dedup(), weld(), ...steps, flatten(), join(), prune(), draco({ quantizePosition: 14, quantizeNormal: 10 }));
    await io.write(path.join(to, dir, file), doc);
    console.log(path.join(dir, file), Math.round(before), "->", Math.round(triangles(doc)), "segitiga");
  }
}
