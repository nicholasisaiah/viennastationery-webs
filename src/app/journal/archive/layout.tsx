import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Arsip Lengkap Artikel Jurnal",
  description:
    "Daftar lengkap seluruh 23 artikel, tips produktivitas, inspirasi desk setup, dan panduan stationery di Vienna Journal.",
  alternates: {
    canonical: "https://viennastationery.my.id/journal/archive",
  },
};

export default function JournalArchiveLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
