# Aset landing page Joy In Life

Berkasnya ada di `public/joy-in-life/`.

| Folder | Isi | Asal dan lisensi |
| --- | --- | --- |
| `hdri/studio_small_03.hdr` | Pencahayaan studio (diperkecil ke 512 x 256) | [Poly Haven, Studio Small 03](https://polyhaven.com/a/studio_small_03), CC0, bebas dipakai komersial |
| `models/*.glb` | Akrilik, cetakan, rantai, dan ring; terkompres DRACO | Dibuat khusus untuk proyek ini oleh `scripts/joy-in-life/build-assets.mjs` |
| `art/*.webp` | Gambar cetakan depan dan belakang | Digambar khusus untuk proyek ini (`scripts/joy-in-life/artwork.mjs`), bukan karakter milik pihak lain |
| `shots/*.webp` | Foto produk untuk kartu koleksi | Hasil render model di atas |
| `src/joy-in-life/assets/fonts/` | Kaisei Tokumin dan Zen Kaku Gothic New (potongan latin) | Google Fonts, SIL Open Font License |
| `draco/` | Pembaca model DRACO | Disalin dari three.js, Apache 2.0 |

## Mengganti dengan produk sendiri

**Punya model 3D (.glb):** simpan di `public/joy-in-life/models/`, lalu ubah `model` di
`src/joy-in-life/lib/products.ts`. Ukuran dan posisi disesuaikan otomatis (ring di atas, gambar menghadap +Z),
dan semua animasi tetap jalan. Material bawaan GLB dipakai apa adanya. Kalau ingin efek akrilik beningnya,
beri nama mesh `Print_Front`, `Print_Back`, `Acrylic`, dan `Metal`.

**Hanya punya gambar desain:** tambahkan SVG transparan 1000 x 1000 ke `scripts/joy-in-life/artwork.mjs`,
lalu jalankan `node scripts/joy-in-life/build-assets.mjs`. Bentuk akrilik mengikuti tepi gambarnya otomatis.

**Kartu koleksi:** ganti foto di `shots/` (WebP latar transparan, rasio 4:5).

**Ulasan:** isi `src/joy-in-life/lib/content.ts` dengan ulasan asli, lalu hapus `sample: true`.
