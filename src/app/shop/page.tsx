import React from "react";
import { Metadata } from "next";
import { ShopPageClient } from "./ShopPageClient";

export const metadata: Metadata = {
  title: "Toko Katalog Produk Alat Tulis Estetik",
  description:
    "Jelajahi 75 koleksi produk stationery estetik pilihan Vienna: binder pastel, notebook spiral, pulpen gel, highlighter, kalkulator meja, dan tempat pensil lucu.",
  alternates: {
    canonical: "https://viennastationery.my.id/shop",
  },
  openGraph: {
    title: "Toko Vienna Stationery — Katalog Alat Tulis & Binder Estetik",
    description: "75 produk buku catatan, pena, binder, kalkulator, dan perlengkapan meja estetik pilihan.",
    url: "https://viennastationery.my.id/shop",
    images: ["https://down-id.img.susercontent.com/file/id-11134207-8224v-mkkje5pc2br56b.webp"],
  },
};

export default function ShopPage() {
  return <ShopPageClient />;
}
