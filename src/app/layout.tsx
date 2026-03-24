import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tarbiya Institute - Islamic Weekend School",
  description:
    "Tarbiya Institute offers Islamic weekend education focusing on Aqidah, Fiqh, Hadith, Quran & Tajweed, and Islamic character development in the Twin Cities, Minnesota.",
  keywords: [
    "Islamic school",
    "weekend school",
    "Tarbiya",
    "Islamic education",
    "Minnesota",
    "Twin Cities",
    "Quran",
    "Tajweed",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
