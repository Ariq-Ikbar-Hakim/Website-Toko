/**
 * Membuat aset landing page Joy In Life:
 *   public/joy-in-life/models/<id>.glb   akrilik + ring logam, dikompres DRACO
 *   public/joy-in-life/art/<id>.webp     cetakan sisi depan
 *   public/joy-in-life/art/<id>-back.webp cetakan sisi belakang
 *   public/joy-in-life/draco/            dekoder DRACO (disalin dari three)
 * Jalankan: node scripts/joy-in-life/build-assets.mjs
 */
import { cp, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import * as THREE from "three";
import { mergeGeometries, mergeVertices, toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Document, NodeIO } from "@gltf-transform/core";
import { KHRDracoMeshCompression } from "@gltf-transform/extensions";
import { draco } from "@gltf-transform/functions";
import draco3d from "draco3dgltf";
import { ARTWORK } from "./artwork.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const OUT = path.join(ROOT, "public/joy-in-life");
const N = 1000; // ukuran kanvas gambar
const UNIT = 3 / N; // 1000 px = 3 satuan dunia
const MARGIN = 34; // lebar tepi akrilik bening di sekeliling gambar
const DEPTH = 0.15;

const world = (x, y) => new THREE.Vector2((x - N / 2) * UNIT, (N / 2 - y) * UNIT);

/** Transparansi gambar + tab ring, dilebarkan sejauh MARGIN lalu dihaluskan. */
async function plateMask(alpha, tab, margin, withTab) {
  let topY = N;
  for (let y = 0; y < N && topY === N; y++)
    for (let x = tab - 45; x <= tab + 45; x++) if (alpha[y * N + x] > 128) { topY = y; break; }
  const hole = { x: tab, y: topY - 52 };

  // Jarak ke piksel gambar terdekat (transformasi jarak dua arah, chamfer).
  const d = new Float32Array(N * N).fill(1e6);
  for (let i = 0; i < d.length; i++) if (alpha[i] > 128) d[i] = 0;
  const relax = (i, x, y, dx, dy, w) => {
    const u = x + dx, v = y + dy;
    if (u >= 0 && v >= 0 && u < N && v < N) d[i] = Math.min(d[i], d[v * N + u] + w);
  };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = y * N + x;
    relax(i, x, y, -1, 0, 1); relax(i, x, y, 0, -1, 1); relax(i, x, y, -1, -1, 1.414); relax(i, x, y, 1, -1, 1.414);
  }
  for (let y = N - 1; y >= 0; y--) for (let x = N - 1; x >= 0; x--) {
    const i = y * N + x;
    relax(i, x, y, 1, 0, 1); relax(i, x, y, 0, 1, 1); relax(i, x, y, 1, 1, 1.414); relax(i, x, y, -1, 1, 1.414);
  }

  const mask = Buffer.alloc(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const inTab = withTab && (Math.hypot(x - hole.x, y - hole.y) < 50 || (Math.abs(x - hole.x) < 50 && y > hole.y && y < topY + 60));
    mask[y * N + x] = d[y * N + x] < margin || inTab ? 255 : 0;
  }
  // Blur besar + ambang tengah = sudut membulat seperti potongan laser akrilik.
  const smooth = await sharp(mask, { raw: { width: N, height: N, channels: 1 } }).blur(withTab ? 11 : 4).toColourspace("b-w").raw().toBuffer();
  return { smooth, hole };
}

/** Telusuri garis luar terbesar dari mask (marching squares dengan interpolasi). */
function traceOutline(m) {
  const at = (x, y) => (x < 0 || y < 0 || x >= N || y >= N ? 0 : m[y * N + x]);
  const T = 127.5;
  const next = new Map();
  const key = (p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`;
  const mix = (a, b) => (T - a) / (b - a);
  for (let y = -1; y < N; y++) for (let x = -1; x < N; x++) {
    const a = at(x, y), b = at(x + 1, y), c = at(x + 1, y + 1), d = at(x, y + 1);
    const code = (a > T ? 8 : 0) | (b > T ? 4 : 0) | (c > T ? 2 : 0) | (d > T ? 1 : 0);
    if (code === 0 || code === 15) continue;
    const top = () => [x + mix(a, b), y], right = () => [x + 1, y + mix(b, c)];
    const bottom = () => [x + mix(d, c), y + 1], left = () => [x, y + mix(a, d)];
    const seg = { 1: [[left, bottom]], 2: [[bottom, right]], 3: [[left, right]], 4: [[right, top]], 5: [[left, top], [right, bottom]], 6: [[bottom, top]], 7: [[left, top]], 8: [[top, left]], 9: [[top, bottom]], 10: [[top, right], [bottom, left]], 11: [[top, right]], 12: [[right, left]], 13: [[right, bottom]], 14: [[bottom, left]] }[code];
    for (const [f, t] of seg) { const p = f(), q = t(); next.set(key(p), q); }
  }
  let best = [];
  while (next.size) {
    const loop = [];
    let k = next.keys().next().value;
    while (next.has(k)) { const q = next.get(k); next.delete(k); loop.push(q); k = key(q); }
    if (loop.length > best.length) best = loop;
  }
  return best;
}

/** Ambil titik berjarak sama lalu haluskan, supaya sisi akrilik tidak bergerigi. */
function resample(points, count) {
  const len = [0];
  for (let i = 1; i <= points.length; i++) {
    const a = points[i - 1], b = points[i % points.length];
    len.push(len[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]));
  }
  const total = len.at(-1);
  let out = [], j = 0;
  for (let n = 0; n < count; n++) {
    const t = (n / count) * total;
    while (len[j + 1] < t) j++;
    const a = points[j], b = points[(j + 1) % points.length], k = (t - len[j]) / (len[j + 1] - len[j] || 1);
    out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]);
  }
  for (let r = 0; r < 3; r++)
    out = out.map((p, i) => {
      const a = out.at(i - 1), b = out[(i + 1) % count];
      return [(a[0] + p[0] * 2 + b[0]) / 4, (a[1] + p[1] * 2 + b[1]) / 4];
    });
  return out;
}

function acrylicGeometry(outline, hole) {
  const shape = new THREE.Shape(outline.map(([x, y]) => world(x, y)));
  const c = world(hole.x, hole.y);
  shape.holes.push(new THREE.Path().absarc(c.x, c.y, 22 * UNIT, 0, Math.PI * 2, true));
  const bevel = 0.03;
  const g = new THREE.ExtrudeGeometry(shape, { depth: DEPTH - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments: 20 });
  g.translate(0, 0, -(DEPTH - bevel * 2) / 2);
  g.deleteAttribute("uv");
  const out = toCreasedNormals(g, 0.7);
  // Muka depan dan belakang harus benar-benar rata, kalau tidak pantulannya melengkung aneh.
  const p = out.attributes.position, n = out.attributes.normal;
  const flat = DEPTH / 2 - 1e-4;
  for (let i = 0; i < p.count; i += 3) {
    const z = [p.getZ(i), p.getZ(i + 1), p.getZ(i + 2)];
    const side = z.every((v) => v > flat) ? 1 : z.every((v) => v < -flat) ? -1 : 0;
    if (side) for (let k = 0; k < 3; k++) n.setXYZ(i + k, 0, 0, side);
  }
  return mergeVertices(out, 1e-4);
}

/** Ring kecil di lubang, rantai pendek, lalu ring kunci besar (dua lilitan). */
function metalGeometry(hole) {
  const c = world(hole.x, hole.y);
  const parts = [];
  const link = (y, turn, length) => {
    const r = 0.075;
    const pts = [];
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r + Math.sign(Math.sin(a)) * (length / 2 - r), 0));
    }
    const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 56, 0.021, 10, true);
    g.rotateY(turn).translate(c.x, y, 0);
    parts.push(g);
  };
  const jump = new THREE.TorusGeometry(0.13, 0.022, 12, 48);
  jump.rotateY(Math.PI / 2).translate(c.x, c.y + 0.095, 0);
  parts.push(jump);
  let y = c.y + 0.095 + 0.13 + 0.085;
  for (let i = 0; i < 4; i++) { link(y, i % 2 ? Math.PI / 2 : 0, 0.25); y += 0.19; }
  const R = 0.36;
  const cy = y - 0.19 + 0.085 + R + 0.01;
  for (const [z, turn] of [[-0.03, 0], [0.03, 0.05]]) {
    const ring = new THREE.TorusGeometry(R, 0.034, 14, 96);
    ring.rotateY(turn).rotateY(Math.PI / 2 - 0.5).translate(c.x, cy, z);
    parts.push(ring);
  }
  const merged = mergeGeometries(parts.map((g) => { g.deleteAttribute("uv"); return g; }));
  return mergeVertices(merged, 1e-5);
}

/**
 * Lembar cetakan, dipotong mengikuti gambar supaya bayangannya ikut berbentuk gambar.
 * UV-nya memetakan gambar 1:1. Sisi belakang dicerminkan karena dilihat dari arah sebaliknya.
 */
function printGeometry(outline, back) {
  const points = outline.map(([x, y]) => world(back ? N - x : x, y));
  const g = new THREE.ShapeGeometry(new THREE.Shape(points));
  const p = g.attributes.position, half = (N * UNIT) / 2;
  g.setAttribute("uv", new THREE.BufferAttribute(Float32Array.from({ length: p.count * 2 }, (_, i) => (i % 2 ? p.getY(i >> 1) : p.getX(i >> 1)) / (half * 2) + 0.5), 2));
  if (back) g.rotateY(Math.PI);
  g.translate(0, 0, back ? -0.012 : 0.012);
  return g;
}

function addMesh(doc, buffer, scene, name, geometry, material) {
  const prim = doc.createPrimitive().setMaterial(material);
  const attr = (semantic, attribute, type) =>
    prim.setAttribute(semantic, doc.createAccessor().setType(type).setArray(new Float32Array(attribute.array)).setBuffer(buffer));
  attr("POSITION", geometry.attributes.position, "VEC3");
  attr("NORMAL", geometry.attributes.normal, "VEC3");
  if (geometry.attributes.uv) attr("TEXCOORD_0", flipV(geometry.attributes.uv), "VEC2");
  const count = geometry.attributes.position.count;
  const index = geometry.index ? geometry.index.array : Uint32Array.from({ length: count }, (_, i) => i);
  prim.setIndices(doc.createAccessor().setType("SCALAR").setArray(new Uint32Array(index)).setBuffer(buffer));
  scene.addChild(doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(prim)));
}
/** glTF memakai sumbu V terbalik dari three.js. */
const flipV = (uv) => ({ array: Float32Array.from(uv.array, (v, i) => (i % 2 ? 1 - v : v)) });

/** Sisi belakang: siluet warna polos dengan tulisan merek dan garis tepi. */
function backSvg(color, art) {
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${N}" height="${N}">
    <rect width="${N}" height="${N}" fill="${color}"/>
    <g fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="7">${Array.from({ length: 11 }, (_, r) => Array.from({ length: 12 }, (_, c) => { const x = c * 100 + (r % 2) * 50 - 50, y = r * 100; return `<circle cx="${x}" cy="${y}" r="50"/><circle cx="${x}" cy="${y}" r="28"/>`; }).join("")).join("")}</g>
    <circle cx="${art.cx}" cy="${art.cy}" r="150" fill="${color}"/><circle cx="${art.cx}" cy="${art.cy}" r="150" fill="#fff"/>
    <g transform="translate(${art.cx} ${art.cy})" fill="none" stroke="${color}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round">
      <path d="M-62 -26 q26 -32 52 0 M10 -26 q26 -32 52 0"/><path d="M-66 24 q66 78 132 0"/></g>
  </svg>`;
}

const io = new NodeIO().registerExtensions([KHRDracoMeshCompression]).registerDependencies({
  "draco3d.encoder": await draco3d.createEncoderModule(),
  "draco3d.decoder": await draco3d.createDecoderModule(),
});

for (const dir of ["models", "art", "draco"]) await mkdir(path.join(OUT, dir), { recursive: true });

await Promise.all(ARTWORK.map(async (art) => {
  const front = sharp(Buffer.from(art.svg)).ensureAlpha();
  const png = await front.png().toBuffer();
  const alpha = await sharp(png).extractChannel(3).raw().toBuffer();

  const { smooth, hole } = await plateMask(alpha, art.tab, MARGIN, true);
  const inner = resample(traceOutline((await plateMask(alpha, art.tab, 20, false)).smooth), 220);
  const outline = resample(traceOutline(smooth), 300);

  const doc = new Document();
  const buffer = doc.createBuffer();
  const scene = doc.createScene(art.id);
  const mat = (name, color, metal, rough) => doc.createMaterial(name).setBaseColorFactor(color).setMetallicFactor(metal).setRoughnessFactor(rough);
  addMesh(doc, buffer, scene, "Print_Front", printGeometry(inner, false), mat("Print_Front", [1, 1, 1, 1], 0, 0.5));
  addMesh(doc, buffer, scene, "Print_Back", printGeometry(inner, true), mat("Print_Back", [1, 1, 1, 1], 0, 0.5));
  addMesh(doc, buffer, scene, "Acrylic", acrylicGeometry(outline, hole), mat("Acrylic", [1, 1, 1, 0.2], 0, 0.05).setAlphaMode("BLEND"));
  addMesh(doc, buffer, scene, "Metal", metalGeometry(hole), mat("Metal", [0.86, 0.87, 0.9, 1], 1, 0.18));
  await doc.transform(draco({ quantizePosition: 14, quantizeNormal: 10 }));
  await io.write(path.join(OUT, "models", `${art.id}.glb`), doc);

  await sharp(png).webp({ quality: 88, alphaQuality: 95 }).toFile(path.join(OUT, "art", `${art.id}.webp`));

  // Titik berat gambar = tempat emblem di sisi belakang (dicerminkan karena dilihat dari belakang).
  let sx = 0, sy = 0, n = 0;
  for (let i = 0; i < alpha.length; i += 7) if (alpha[i] > 128) { sx += i % N; sy += (i / N) | 0; n++; }
  const back = Buffer.from(backSvg(art.back, { cx: N - sx / n, cy: sy / n }));
  const mirroredArt = await sharp(png).flop().png().toBuffer();
  await sharp(back).composite([{ input: mirroredArt, blend: "dest-in" }]).webp({ quality: 86 }).toFile(path.join(OUT, "art", `${art.id}-back.webp`));
  console.log(art.id, "ok");
}));

const decoder = path.join(ROOT, "node_modules/three/examples/jsm/libs/draco/gltf");
for (const f of ["draco_decoder.wasm", "draco_wasm_wrapper.js"]) await cp(path.join(decoder, f), path.join(OUT, "draco", f));
