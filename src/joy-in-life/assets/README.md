# Aset landing page Joy In Life

Berkasnya ada di `public/joy-in-life/`.

| Folder | Isi | Asal dan lisensi |
| --- | --- | --- |
| `hdri/studio_small_03.hdr` | Pencahayaan studio (diperkecil ke 512 x 256) | [Poly Haven, Studio Small 03](https://polyhaven.com/a/studio_small_03), CC0, bebas dipakai komersial |
| `models/*.glb` | Gantungan kunci, terkompres DRACO | Dibuat dari foto produk Joy In Life, lalu diringankan dengan `scripts/optimize-models.mjs` |
| `shots/*.webp` | Foto produk untuk kartu koleksi | Hasil render model di atas |
| `src/joy-in-life/assets/fonts/` | Kaisei Tokumin dan Zen Kaku Gothic New (potongan latin) | Google Fonts, SIL Open Font License |
| `draco/` | Pembaca model DRACO | Disalin dari three.js, Apache 2.0 |

## Mengganti atau menambah produk

1. Taruh model asli (`.glb`) di satu folder, lalu jalankan `npm run models -- "<folder itu>"`.
   Hasil ringannya masuk ke `public/joy-in-life/models/`. Ring harus di atas dan sisi depan menghadap +Z.
2. Taruh fotonya di `public/joy-in-life/shots/` (WebP latar transparan, rasio 4:5).
3. Tambah barisnya di `variants` milik produknya di `src/joy-in-life/lib/products.ts`. Ukuran, posisi, dan animasi menyesuaikan sendiri.
   Semua varian bisa dipilih di halaman Lihat 3D (`/lihat-3d?produk=<id>&varian=<id>`).
   Daftar `GALLERY` di berkas yang sama menentukan mana yang mengorbit di galeri 3D halaman utama.

**Ulasan:** isi `src/joy-in-life/lib/content.ts` dengan ulasan asli, lalu hapus `sample: true`.
