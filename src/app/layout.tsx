import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "JexCrypt — Encryption Laboratory",
  description: "Interactive encryption laboratory & secure communication platform. Features custom JexCrypt algorithm, hash generators, and cryptography tools. Created by Jexen.",
  keywords: ["encryption", "cryptography", "security", "hash", "Base64", "Caesar cipher", "password generator", "JexCrypt"],
  authors: [{ name: "Jexen" }],
  creator: "Jexen",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
