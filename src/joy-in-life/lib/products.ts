/**
 * Data koleksi. Untuk mengganti produk: ubah teks di sini, lalu ganti berkasnya
 * di public/joy-in-life (lihat src/joy-in-life/assets/README.md).
 */
export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  /** Model 3D. Boleh diganti GLB buatan sendiri; ukuran dan posisinya disesuaikan otomatis. */
  model: string;
  /** Gambar cetakan. Hanya dipakai bila GLB punya mesh Print_Front / Print_Back. */
  front?: string;
  back?: string;
  /** Foto untuk kartu koleksi. */
  image: string;
  /** Warna cahaya saat produk disorot. */
  glow: string;
};

const BASE = "/joy-in-life";
const files = (id: string) => ({
  model: `${BASE}/models/${id}.glb`,
  front: `${BASE}/art/${id}.webp`,
  back: `${BASE}/art/${id}-back.webp`,
  image: `${BASE}/shots/${id}.webp`,
});

export const PRODUCTS: Product[] = [
  { id: "maneki", name: "Lucky Mochi", category: "Lucky charms", description: "A round little cat with one paw up, ready to wave good things your way.", glow: "#ff5c5c", ...files("maneki") },
  { id: "kitsu", name: "Kitsu", category: "Forest friends", description: "A fox in a teal scarf who has clearly just finished a very good snack.", glow: "#ff8a3c", ...files("kitsu") },
  { id: "tsuki", name: "Moon Bunny", category: "Dreamy", description: "Sitting on a crescent moon, bow tie straight, up well past bedtime.", glow: "#a98bff", ...files("tsuki") },
  { id: "pixel", name: "Player Slime", category: "Gamers", description: "Headset on, controller charged. Always up for one more round.", glow: "#54d6c4", ...files("pixel") },
  { id: "koi", name: "Koi Drift", category: "Lucky charms", description: "Coral patches and flowing fins, made to swing from a bag strap.", glow: "#ff8f86", ...files("koi") },
  { id: "oni", name: "Little Oni", category: "Anime style", description: "Small horns, one fang and a flower in her hair. Mostly harmless.", glow: "#7c5cf0", ...files("oni") },
];

export const STORES = {
  joyInLife: { label: "Visit Joy In Life Store", href: "https://shopee.co.id/joyinlife.sby" },
  bonekaMurah: { label: "Visit Boneka Murah Store", href: "https://shopee.co.id/bonekamurah.sby" },
} as const;
