import React from "react";
import { Metadata } from "next";
import { AboutPageClient } from "./AboutPageClient";

export const metadata: Metadata = {
  title: "Tentang Kami — Cerita, Filosofi & Tim Kami",
  description:
    "Kenali asal mula Vienna Stationery, filosofi desain kami, dan tim kreatif yang menghadirkan keindahan ke meja belajarmu.",
  alternates: {
    canonical: "https://viennastationery.my.id/about",
  },
  openGraph: {
    title: "Tentang Vienna Stationery — Membuat Momen Sehari-hari Lebih Indah",
    description: "Cerita di balik koleksi stationery estetik, filosofi, dan orang-orang di balik Vienna.",
    url: "https://viennastationery.my.id/about",
    images: ["https://down-id.img.susercontent.com/file/id-11134207-82251-mjrwywfom8ef33.webp"],
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
