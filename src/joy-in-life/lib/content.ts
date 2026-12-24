/** Urutannya mengikuti sudut kamera di animations/director.ts. */
export const SPECS = [
  { title: "Rangkaian Logam", text: "Rantai, bingkai, dan ring berwarna emas atau perak yang memantulkan cahaya dari segala arah." },
  { title: "Warna Mengilap", text: "Warna cerah dengan permukaan licin, dibingkai garis logam di setiap bentuknya." },
  { title: "Penuh Hiasan", text: "Satu gantungan berisi beberapa hiasan yang ikut berayun setiap kali kamu bergerak." },
  { title: "Aksen Mutiara", text: "Butiran putih bergaya mutiara menambah kesan manis di antara warna-warnanya." },
  { title: "Ring Besar", text: "Ring lebar yang mudah dipasang di tas, kunci, atau tempat pensil." },
];

export const REASONS = [
  { icon: "gem", title: "Bahan Premium", text: "Logam dan warna mengilap yang dipilih supaya tampil cantik di tas maupun kunci." },
  { icon: "hand", title: "Kualitas Buatan Tangan", text: "Setiap gantungan dirangkai dan diperiksa dengan tangan sebelum dikemas." },
  { icon: "parcel", title: "Pengiriman Cepat", text: "Pesanan dikemas rapi lalu segera diserahkan ke kurir." },
  { icon: "shield", title: "Penjual Tepercaya", text: "Pembayaran lewat Shopee, jadi uangmu terlindungi sampai pesanan tiba." },
] as const;

export type Review = { name: string; text: string; product: string; sample?: boolean };

/**
 * PENTING: semua ulasan di bawah hanyalah CONTOH TATA LETAK, bukan ulasan pembeli sungguhan.
 * Ganti dengan ulasan asli dari Shopee, lalu hapus `sample: true`.
 * Selama `sample` masih true, kartu menampilkan label "Contoh".
 */
export const REVIEWS: Review[] = [
  { name: "Nama pembeli", text: "Cerinya mengilap sekali. Di tas malah lebih cantik daripada di foto.", product: "Bagcharm Red Cherry", sample: true },
  { name: "Nama pembeli", text: "Kucingnya lucu dan warna bunganya lembut. Suka banget.", product: "Bagcharm Cats", sample: true },
  { name: "Nama pembeli", text: "Dikemas rapi dan ringnya terasa kokoh. Sudah mengincar yang berikutnya.", product: "Bagcharm Seaworld", sample: true },
  { name: "Nama pembeli", text: "Beli satu untuk saya, satu untuk adik. Sekarang kami ingin semuanya.", product: "Bagcharm Cat Pearl", sample: true },
  { name: "Nama pembeli", text: "Lebahnya menggemaskan, warnanya bikin kunci saya gampang dicari.", product: "Bagcharm Honey Bee", sample: true },
  { name: "Nama pembeli", text: "Warnanya cerah dan detailnya rapi. Puas dengan hasilnya.", product: "Bagcharm Butterfly", sample: true },
];
