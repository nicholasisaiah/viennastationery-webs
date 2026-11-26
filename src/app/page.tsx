import React from "react";
import { Metadata } from "next";
import {
  HeroSection,
  AboutSection,
  StorySection,
  PillarsSection,
  BentoGridSection,
  FavoritesSection,
  QuoteBannerSection,
  NavigationGridSection,
} from "@/components/home";
import { CtaFooterSection } from "@/components/layout/CtaFooterSection";

export const metadata: Metadata = {
  title: {
    absolute: "Vienna Stationery — Alat Tulis, Binder & Jurnal Estetik Indonesia",
  },
  description:
    "Toko stationery estetik dan jurnal kreatif untuk menemani meja belajarmu. Temukan binder pastel, notebook spiral, highlighter, pulpen gel, dan inspirasi produktivitas harian.",
  alternates: {
    canonical: "https://viennastationery.my.id",
  },
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO */}
      <HeroSection />

      {/* 2. A LITTLE ABOUT VIENNA ♡ */}
      <AboutSection />

      {/* 3. IT STARTED WITH THE LITTLE THINGS. */}
      <StorySection />

      {/* 4. CUTE / USEFUL / CREATIVE */}
      <PillarsSection />

      {/* 5. THE VIENNA WORLD (Bento grid) */}
      <BentoGridSection />

      {/* 6. A FEW VIENNA FAVORITES ♡ */}
      <FavoritesSection />

      {/* 7. BANNER KUTIPAN */}
      <QuoteBannerSection />

      {/* 8. THERE'S MORE TO VIENNA ♡ */}
      <NavigationGridSection />

      {/* 9. CTA PENUTUP + FOOTER */}
      <CtaFooterSection />
    </div>
  );
}
