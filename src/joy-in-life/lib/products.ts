/**
 * Data produk. Untuk mengganti atau menambah varian: ubah teks di sini, lalu taruh berkasnya
 * di public/joy-in-life (lihat src/joy-in-life/assets/README.md).
 */
export type Variant = {
  id: string;
  label: string;
  /** Kalau diisi, menggantikan keterangan produk saat varian ini dipilih. */
  description?: string;
  /** Warna cahaya saat varian disorot. */
  glow: string;
  /** Model 3D penuh. Ukuran dan posisinya disesuaikan otomatis. */
  model: string;
  /** Versi ringan, dipakai saat banyak gantungan tampil bersama. */
  lite: string;
  /** Foto untuk kartu dan tombol pilihan. */
  image: string;
};

export type Product = {
  id: string;
  /** Nama singkat untuk tombol. */
  name: string;
  /** Nama resmi di toko. */
  title: string;
  description: string;
  variants: Variant[];
};

const BASE = "/joy-in-life";
const files = (id: string) => ({ model: `${BASE}/models/${id}.glb`, lite: `${BASE}/models/ringan/${id}.glb`, image: `${BASE}/shots/${id}.webp` });

const TAIL_COLORS = [
  { id: "pink", label: "Pink", glow: "#ffb3c4" },
  { id: "white", label: "White", glow: "#e9edf5" },
  { id: "choco", label: "Choco", glow: "#d9a06a" },
  { id: "gray", label: "Gray", glow: "#c3c8d4" },
];

export const PRODUCTS: Product[] = [
  {
    id: "bagcharm", name: "Bagcharm", title: "Gantungan Kunci Bagcharm",
    description: "Rangkaian hiasan logam warna-warni untuk tas dan kunci.",
    variants: [
      { id: "red-cherry", label: "Red Cherry", description: "Sepasang ceri merah mengilap dengan daun hijau, ceri mungil, dan butiran putih bergaya mutiara.", glow: "#ff5c5c", ...files("ceri") },
      { id: "black-cherry", label: "Black Cherry", description: "Ceri hitam mengilap dengan rantai dan daun warna perak. Tampil manis dengan cara yang lebih tegas.", glow: "#b9c6e0", ...files("cerihitam") },
      { id: "honey-bee", label: "Honey Bee", description: "Bunga matahari, lebah, sarang madu, dan setoples madu dalam satu rangkaian yang ceria.", glow: "#ffb52e", ...files("lebah") },
      { id: "cat-pearl", label: "Cat Pearl", description: "Kucing putih bermotif bunga matahari, bersama kucing penuh hati dan lingkaran tulip.", glow: "#ffc46b", ...files("kucingbunga") },
      { id: "cats", label: "Cats", description: "Kucing putih duduk tenang di lingkaran bunga sakura, ditemani kucing kecil merah muda.", glow: "#ff9fc0", ...files("sakura") },
      { id: "butterfly", label: "Butterfly", description: "Kupu-kupu hitam dan merah muda membawa tulip, lengkap dengan hati dan bunga kecil.", glow: "#f58ad6", ...files("kupu") },
      { id: "seaworld", label: "Seaworld", description: "Lumba-lumba, gurita, dan kerang mengelilingi liontin bundar yang menyimpan suasana pantai.", glow: "#4cc4ee", ...files("laut") },
      { id: "shell", label: "Shell", description: "Ekor putri duyung merah koral bersama bintang laut, kerang spiral, dan hati bersisik warna pelangi.", glow: "#ff9d8f", ...files("shell") },
      { id: "valley-flower", label: "Valley Flower", description: "Bunga merah muda dan putih bersama dua bunga lonceng, daun, dan kupu-kupu kecil.", glow: "#ff8fc0", ...files("valley-flower") },
      { id: "roses-kiss", label: "Roses Kiss", description: "Hati berpita LOVE dengan mawar, bibir, lipstik, dan hati kecil yang serba merah.", glow: "#ff5c5c", ...files("roses-kiss") },
      { id: "star-i-love-you", label: "Star I Love You", description: "Hati bertuliskan I LOVE YOU bersama tongkat bintang, bunga merah, dan mawar dalam sangkar.", glow: "#ff6f6f", ...files("star-i-love-you") },
    ],
  },
  {
    id: "ballerina", name: "Pom Pom Ballerina", title: "Gantungan Kunci Bag Charm Pom Pom Ballerina",
    description: "Pom pom berbulu lembut dengan hiasan balerina warna emas. Tersedia dalam tiga warna.",
    variants: [
      { id: "light-brown", label: "Light Brown", glow: "#e8c79a", ...files("ballerina-light-brown") },
      { id: "blue", label: "Blue", glow: "#9cc3ea", ...files("ballerina-blue") },
      { id: "white", label: "White", glow: "#e9edf5", ...files("ballerina-white") },
    ],
  },
  {
    id: "rabbit-bear-cat", name: "Rabbit Bear Cat", title: "Gantungan Kunci Boneka Rabbit Bear Cat Big Tail Berdecit Bunyi",
    description: "Boneka berbulu yang berdecit bunyi, dengan ekor besar atau ekor kecil dalam empat warna.",
    variants: [["big", "Big Tail"], ["small", "Small Tail"]].flatMap(([size, name]) =>
      TAIL_COLORS.map(({ id, label, glow }) => ({ id: `${size}-${id}`, label: `${name} ${label}`, glow, ...files(`${size}-tail-${id}`) })),
    ),
  },
  {
    id: "we-bare-bear", name: "We Bare Bear", title: "Gantungan Kunci WBB We Bare Bear Beruang Coklat Grizzy White Bear Panda",
    description: "Figur beruang dengan tali hitam bergaris putih, ring, dan satu hiasan kecil.",
    variants: [
      { id: "ice-bear", label: "Ice Bear WBB", description: "Beruang putih dengan hiasan kecil biru, ring, dan tali hitam bergaris putih.", glow: "#dfeaf5", ...files("wbb-ice-bear") },
      { id: "panda", label: "Panda WBB", description: "Panda hitam putih dengan hiasan kamera, ring, dan tali hitam bergaris putih.", glow: "#c3c8d4", ...files("wbb-panda") },
      { id: "grizzy", label: "Grizzy WBB", description: "Beruang cokelat dengan hiasan bola basket, ring, dan tali hitam bergaris putih.", glow: "#d98a55", ...files("wbb-grizzy") },
    ],
  },
  {
    id: "kitten-fur-ball", name: "Kitten Fur Ball", title: "Gantungan Kunci Kucing Cat Neckerchief Kitten Fur Ball Rantai Gantung Ponsel Gantungan Dekorasi HP",
    description: "Gantungan kecil untuk ponsel, tas, atau kunci.",
    variants: [
      ...[["blue", "Blue", "#a9c8ee"], ["black", "Black", "#aab4cc"], ["pink", "Pink", "#ffb3c4"], ["white", "White", "#e9edf5"]].map(([id, label, glow]) => ({
        id: `kitten-pom-${id}`, label: `Kitten Pom ${label}`, description: "Kucing kecil bersyal dengan pom pom berbulu dan tali ponsel.", glow, ...files(`kitten-pom-${id}`),
      })),
      ...[["blue", "Blue", "#a5e3ea"], ["pink", "Pink", "#ff9fb0"]].map(([id, label, glow]) => ({
        id: `jelly-fish-${id}`, label: `Jelly Fish ${label}`, description: "Hiasan jelly fish dengan bintang kecil di bawahnya dan tali ponsel.", glow, ...files(`jelly-fish-${id}`),
      })),
      ...[["pink", "Pink", "#ff9fd0"], ["blue", "Blue", "#8fc4ff"], ["purple", "Purple", "#c3a2ff"]].map(([id, label, glow]) => ({
        id: `butterfly-${id}`, label: `Butterfly ${label}`, description: "Kupu-kupu bening dengan rantai perak, manik bulat, dan kait.", glow, ...files(`butterfly-${id}`),
      })),
    ],
  },
];

/** Satu kartu di halaman utama. */
export type Item = { name: string; line: string; href: string; look: Variant };

/** Cari produk dan varian dari alamat halaman; yang tidak dikenal kembali ke pilihan pertama. */
export function findLook(produk: unknown, varian: unknown) {
  const product = Math.max(0, PRODUCTS.findIndex((p) => p.id === produk));
  const variant = Math.max(0, PRODUCTS[product].variants.findIndex((v) => v.id === varian));
  return { product, variant };
}

export const viewerPath = (p: Product, v: Variant) => `/lihat-3d?produk=${p.id}&varian=${v.id}`;

const [bagcharm, ...others] = PRODUCTS;

/** Koleksi: tiap varian Bagcharm berbentuk lain, jadi punya kartu sendiri. Produk lain cukup satu kartu. */
export const ITEMS: Item[] = [
  ...bagcharm.variants.map((v) => ({ name: v.label, line: bagcharm.title, href: viewerPath(bagcharm, v), look: v })),
  ...others.map((p) => ({ name: p.title, line: `${p.variants.length} pilihan`, href: viewerPath(p, p.variants[0]), look: p.variants[0] })),
];

/** Yang mengorbit di galeri 3D; dibatasi supaya tetap ringan. Yang pertama juga tampil di pembuka dan penutup. */
export const GALLERY: Item[] = [
  ...["red-cherry", "honey-bee", "cat-pearl", "cats", "seaworld"].map((id) => ITEMS.find((i) => i.look.id === id)!),
  ...others.map((p) => ({ name: p.name, line: p.title, href: viewerPath(p, p.variants[0]), look: p.variants[0] })),
];

export const STORES = {
  joyInLife: { label: "Kunjungi Toko Joy In Life", href: "https://shopee.co.id/joy.il" },
  bonekaMurah: { label: "Kunjungi Toko Boneka Murah", href: "https://shopee.co.id/bonekamurah.sby" },
} as const;
