import React from "react";
import { Metadata } from "next";
import {
  PeopleHeroSection,
  WhoMadeThisSection,
  MeetThePeopleSection,
  ThingsAboutUsSection,
  TimelineSection,
  DraftsCollageSection,
  PeopleQuoteBanner,
  PeopleJsonLd,
} from "@/components/people";
import { CtaFooterSection } from "@/components/layout/CtaFooterSection";

export const metadata: Metadata = {
  title: "Orang-Orang di Balik Web Ini",
  description:
    "Kenali tim pengembang dan kreator di balik website Vienna Stationery: Carmen Jessalyn Tjong Malik, Hendri, dan Nicholas Isaiah.",
  alternates: {
    canonical: "https://viennastationery.my.id/people-behind-this-web",
  },
  openGraph: {
    title: "Orang-Orang di Balik Web Ini — Vienna Stationery",
    description: "Tim desainer, pengarah kreatif, dan pengembang web di balik Vienna Stationery.",
    url: "https://viennastationery.my.id/people-behind-this-web",
    images: ["https://viennastationery.my.id/team/carmen.jpg"],
  },
};

export default function PeoplePage() {
  return (
    <div className="min-h-screen bg-vienna-cream flex flex-col justify-between font-nunito">
      <PeopleJsonLd />

      <div>
        {/* 1. HERO */}
        <PeopleHeroSection />

        {/* 2. SO... WHO MADE THIS? */}
        <WhoMadeThisSection />

        {/* 3. MEET THE PEOPLE ♡ */}
        <MeetThePeopleSection />

        {/* 4. A FEW THINGS ABOUT US */}
        <ThingsAboutUsSection />

        {/* 5. FROM IDEA → LITTLE DETAILS → THIS WEBSITE. */}
        <TimelineSection />

        {/* 6. SOMEWHERE BETWEEN THE DRAFTS AND THE FINAL VERSION ♡ */}
        <DraftsCollageSection />

        {/* 7. BANNER KUTIPAN */}
        <PeopleQuoteBanner />
      </div>

      {/* 8. FOOTER */}
      <CtaFooterSection />
    </div>
  );
}
