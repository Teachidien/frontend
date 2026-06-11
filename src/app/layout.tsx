import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Bos Auto Rental - Sewa Kendaraan Terpercaya",
  description: "Temukan kendaraan terbaik untuk perjalanan Anda. Kami menyediakan berbagai pilihan mobil dan motor terawat dengan harga kompetitif.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
