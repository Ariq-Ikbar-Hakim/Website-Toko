import localFont from "next/font/local";
import "./globals.css";
import "@/joy-in-life/joy.css";

// Hanya potongan huruf latin yang disimpan. Lewat next/font/google, seluruh huruf Jepangnya (5 MB) ikut diunduh.
const kaisei = localFont({
  src: [
    { path: "../joy-in-life/assets/fonts/kaisei-tokumin-700.woff2", weight: "700" },
    { path: "../joy-in-life/assets/fonts/kaisei-tokumin-800.woff2", weight: "800" },
  ],
  variable: "--font-kaisei",
  adjustFontFallback: "Times New Roman",
});
const zen = localFont({
  src: [
    { path: "../joy-in-life/assets/fonts/zen-kaku-gothic-new-400.woff2", weight: "400" },
    { path: "../joy-in-life/assets/fonts/zen-kaku-gothic-new-500.woff2", weight: "500" },
    { path: "../joy-in-life/assets/fonts/zen-kaku-gothic-new-700.woff2", weight: "700" },
  ],
  variable: "--font-zen",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="id" className={`${kaisei.variable} ${zen.variable}`}><body>{children}</body></html>;
}
