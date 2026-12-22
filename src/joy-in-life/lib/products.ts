/**
 * Data koleksi. Untuk mengganti produk: ubah teks di sini, lalu ganti berkasnya
 * di public/joy-in-life (lihat src/joy-in-life/assets/README.md).
 */
export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  /** Model 3D penuh untuk gantungan utama. Ukuran dan posisinya disesuaikan otomatis. */
  model: string;
  /** Versi ringan, dipakai saat banyak gantungan tampil bersama. */
  lite: string;
  /** Foto untuk kartu koleksi. */
  image: string;
  /** Warna cahaya saat produk disorot. */
  glow: string;
};

const BASE = "/joy-in-life";
const files = (id: string) => ({ model: `${BASE}/models/${id}.glb`, lite: `${BASE}/models/ringan/${id}.glb`, image: `${BASE}/shots/${id}.webp` });

/** Produk pertama tampil di bagian pembuka dan penutup. */
export const PRODUCTS: Product[] = [
  { id: "ceri", name: "Ceri Merah", category: "Buah", description: "Sepasang ceri merah mengilap dengan daun hijau, ceri mungil, dan butiran putih bergaya mutiara.", glow: "#ff5c5c", ...files("ceri") },
  { id: "sakura", name: "Kucing Sakura", category: "Kucing", description: "Kucing putih duduk tenang di lingkaran bunga sakura, ditemani kucing kecil merah muda.", glow: "#ff9fc0", ...files("sakura") },
  { id: "lebah", name: "Bunga Matahari & Lebah", category: "Taman", description: "Bunga matahari, lebah, sarang madu, dan setoples madu dalam satu rangkaian yang ceria.", glow: "#ffb52e", ...files("lebah") },
  { id: "laut", name: "Harta Laut", category: "Laut", description: "Lumba-lumba, gurita, dan kerang mengelilingi liontin bundar yang menyimpan suasana pantai.", glow: "#4cc4ee", ...files("laut") },
  { id: "kupu", name: "Kupu-\u2060Kupu Tulip", category: "Taman", description: "Kupu-kupu hitam dan merah muda membawa tulip, lengkap dengan hati dan bunga kecil.", glow: "#f58ad6", ...files("kupu") },
  { id: "kucingbunga", name: "Kucing Bunga", category: "Kucing", description: "Kucing putih bermotif bunga matahari, bersama kucing penuh hati dan lingkaran tulip.", glow: "#ffc46b", ...files("kucingbunga") },
  { id: "cerihitam", name: "Ceri Hitam", category: "Buah", description: "Ceri hitam mengilap dengan rantai dan daun warna perak. Tampil manis dengan cara yang lebih tegas.", glow: "#b9c6e0", ...files("cerihitam") },
];

export const STORES = {
  joyInLife: { label: "Kunjungi Toko Joy In Life", href: "https://shopee.co.id/joy.il" },
  bonekaMurah: { label: "Kunjungi Toko Boneka Murah", href: "https://shopee.co.id/bonekamurah.sby" },
} as const;
