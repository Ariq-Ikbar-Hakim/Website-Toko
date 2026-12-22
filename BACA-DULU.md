# Joy In Life di komputer sendiri

1. Pasang Node.js versi LTS (22 atau lebih baru) dari https://nodejs.org, kalau belum ada.
2. Klik dua kali `Buka-Website.cmd`. Pertama kali perlu internet dan beberapa menit; berikutnya langsung terbuka.
3. Website terbuka di http://localhost:3210. Tutup jendela hitamnya untuk mematikan.

Mengubah isi: `src/joy-in-life/lib/products.ts` (produk) dan `src/joy-in-life/lib/content.ts` (ulasan dan tulisan).
Setelah mengubah, tutup lalu buka lagi `Buka-Website.cmd`; perubahannya disiapkan otomatis.
`npm run dev` atau `pnpm dev` hanya untuk mengedit. Dalam mode itu website terasa jauh lebih berat daripada aslinya.
Cara mengganti gambar dan model 3D: `src/joy-in-life/assets/README.md`.
