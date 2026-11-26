"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { PaperTextureBackground } from "@/components/ui/PaperTextureBackground";
import { WashiTape } from "@/components/ui/WashiTape";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/contexts/LanguageContext";

export default function NotFound() {
  const { lang } = useLanguage();

  return (
    <div className="min-h-screen bg-vienna-cream flex flex-col justify-between font-nunito">
      <PaperTextureBackground variant="gray" className="flex-1 flex items-center justify-center py-20 px-4">
        <div className="relative bg-white rounded-3xl p-8 sm:p-12 md:p-16 max-w-xl w-full text-center shadow-medium border border-vienna-lavender/40">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <WashiTape color="pink" width="90px" rotation={-3} />
          </div>

          <span className="inline-block text-vienna-rose font-outfit text-xs font-bold uppercase tracking-[0.25em] px-4 py-1.5 bg-vienna-pink-circle rounded-pill mb-4">
            404 — NOT FOUND
          </span>

          <h1 className="font-fredoka font-bold text-vienna-text-heading text-3xl sm:text-4xl md:text-5xl leading-tight">
            {lang === "id" ? "Halaman Ini Masih Kosong ♡" : "This Page Is Blank ♡"}
          </h1>

          <p className="font-nunito text-vienna-text-muted text-sm sm:text-base mt-4 leading-relaxed max-w-md mx-auto">
            {lang === "id"
              ? "Sepertinya halaman yang kamu cari telah berpindah atau belum ditulis di jurnal kami. Yuk kembali ke halaman utama!"
              : "It seems the page you are looking for has moved or hasn't been written in our journal yet. Let's head back!"}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            <Button href="/" variant="primary" size="md">
              {lang === "id" ? "Ke Beranda" : "Back to Home"}
            </Button>
            <Button href="/shop" variant="secondary" size="md">
              {lang === "id" ? "Lihat Katalog Toko" : "Browse Shop"}
            </Button>
            <Button href="/journal" variant="secondary" size="md">
              {lang === "id" ? "Baca Jurnal" : "Read Journal"}
            </Button>
          </div>
        </div>
      </PaperTextureBackground>

      <Footer />
    </div>
  );
}
