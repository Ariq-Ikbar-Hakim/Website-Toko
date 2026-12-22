export const SPECS = [
  { title: "Premium Acrylic", text: "Thick, clear and polished along the edge, so light runs all the way around it." },
  { title: "Double Side Printing", text: "Turn it over. The back is printed too, so it looks right from every angle." },
  { title: "Waterproof", text: "The print is sealed in. Rain and spilled drinks wipe straight off." },
  { title: "Scratch Resistant", text: "A hard, glossy face that keeps its shine next to your keys." },
  { title: "High Quality Metal Ring", text: "A double-wound ring that opens when you want it to, and only then." },
];

export const REASONS = [
  { icon: "gem", title: "Premium Material", text: "Clear acrylic and solid metal hardware, picked to survive daily life on a bag." },
  { icon: "hand", title: "Handmade Quality", text: "Every charm is assembled and checked by hand before it is packed." },
  { icon: "parcel", title: "Fast Shipping", text: "Orders are packed carefully and handed to the courier without the wait." },
  { icon: "shield", title: "Trusted Seller", text: "Checkout runs through Shopee, so your payment is protected until it arrives." },
] as const;

export type Review = { name: string; text: string; product: string; sample?: boolean };

/**
 * PENTING: semua ulasan di bawah hanyalah CONTOH TATA LETAK, bukan ulasan pembeli sungguhan.
 * Ganti dengan ulasan asli dari Shopee, lalu hapus `sample: true`.
 * Selama `sample` masih true, kartu menampilkan label "Sample".
 */
export const REVIEWS: Review[] = [
  { name: "Buyer name", text: "The edges catch the light so nicely. It looks even better on my bag than in the photos.", product: "Lucky Mochi", sample: true },
  { name: "Buyer name", text: "Both sides are printed, so it never flips to a blank back. Small thing, big difference.", product: "Player Slime", sample: true },
  { name: "Buyer name", text: "Packed really well and the ring feels solid. Already picking the next one.", product: "Moon Bunny", sample: true },
  { name: "Buyer name", text: "Bought one for me and one for my sister. Now we both want the whole set.", product: "Kitsu", sample: true },
  { name: "Buyer name", text: "It lives on my keys and still looks new.", product: "Koi Drift", sample: true },
  { name: "Buyer name", text: "The colours are bright and the lines are sharp. Very happy with it.", product: "Little Oni", sample: true },
];
