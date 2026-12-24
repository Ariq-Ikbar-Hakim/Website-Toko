/**
 * Meringankan model GLB untuk website: menggabungkan bagian berbahan sama,
 * mengurangi segitiga yang tidak terlihat bedanya, lalu mengompres dengan DRACO.
 * Tiap model menghasilkan dua berkas: versi penuh (models/) untuk gantungan utama,
 * dan versi ringan (models/ringan/) untuk saat banyak gantungan tampil bersama.
 * Model berbulu (bahan bernama "Bulu_...") tidak disederhanakan karena lapisan bulunya bisa saling menembus:
 * versi penuhnya disalin apa adanya, versi ringannya hanya memakai sepertiga lapisan dan sepertiga helai. Urutan lapisannya
 * juga dijaga (tanpa digabung), karena bulu yang tembus pandang harus digambar dari lapisan dalam ke luar.
 * Pakai: node scripts/optimize-models.mjs <folder-asal>
 */
import { copyFile, mkdir, readdir } from "node:fs/promises";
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

const isFur = (doc) => doc.getRoot().listMaterials().some((m) => m.getName().startsWith("Bulu_"));

/** Menyisakan satu dari tiap `keep` helai. Satu helai adalah segitiga yang saling tersambung; urutannya tetap. */
const thinStrands = (p, keep) => {
  const index = p.getIndices().getArray();
  const parent = Int32Array.from({ length: p.getAttribute("POSITION").getCount() }, (_, i) => i);
  const root = (i) => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; };
  for (let i = 0; i < index.length; i += 3) {
    parent[root(index[i])] = root(index[i + 1]);
    parent[root(index[i + 1])] = root(index[i + 2]);
  }
  const size = new Map(), order = new Map();
  for (let i = 0; i < index.length; i += 3) size.set(root(index[i]), (size.get(root(index[i])) ?? 0) + 1);
  // Segitiga tunggal di sudut kotak batas menentukan urutan gambar, jadi tidak ikut dibuang.
  for (const [strand, n] of size) if (n > 1) order.set(strand, order.size);
  const kept = [];
  for (let i = 0; i < index.length; i += 3) {
    if ((order.get(root(index[i])) ?? 0) % keep === 0) kept.push(index[i], index[i + 1], index[i + 2]);
  }
  p.getIndices().setArray(new index.constructor(kept));
};

/** Lapisan 0 adalah badan yang padat; dari lapisan bulunya cukup tiap yang ketiga, termasuk yang terluar. */
const thinFur = (doc) => {
  for (const p of parts(doc)) {
    const [, layer] = p.getMaterial()?.getName().match(/^Bulu_(\w+)$/) ?? [];
    if (layer === undefined) {
      // Logam dan badan di luar bulu aman disederhanakan.
      if (count(p) > 1000) simplifyPrimitive(p, { simplifier: MeshoptSimplifier, ratio: count(p) > 7500 ? 0.12 : 0.35, error: 0.004 });
    } else if (Number(layer) > 0 && Number(layer) % 3) p.dispose();
    else if (Number.isNaN(Number(layer))) thinStrands(p, 3);
  }
};

const VERSIONS = [
  { dir: "", steps: [simplifyDense(7500, Infinity, 0.35, 0.001)] },
  { dir: "ringan", steps: [simplifyDense(7500, Infinity, 0.08, 0.006), simplifyDense(1000, 7000, 0.3, 0.0015), dropClearcoat] },
];

for (const file of (await readdir(from)).filter((f) => f.endsWith(".glb"))) {
  const fur = isFur(await io.read(path.join(from, file)));
  for (const { dir, steps } of VERSIONS) {
    if (fur && !dir) {
      await copyFile(path.join(from, file), path.join(to, file));
      continue;
    }
    const doc = await io.read(path.join(from, file));
    const before = triangles(doc);
    const quality = { quantizePosition: 14, quantizeNormal: 10 };
    await doc.transform(...(fur
      ? [thinFur, dropClearcoat, prune(), draco(quality)]
      : [dedup(), weld(), ...steps, flatten(), join(), prune(), draco(quality)]));
    await io.write(path.join(to, dir, file), doc);
    console.log(path.join(dir, file), Math.round(before), "->", Math.round(triangles(doc)), "segitiga");
  }
}
