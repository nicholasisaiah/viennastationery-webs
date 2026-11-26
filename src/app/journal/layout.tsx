import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vienna Journal — Inspirasi Meja Belajar, Journaling & Gaya Hidup",
  description:
    "Baca 23 artikel inspiratif seputar penataan meja belajar estetik (desk setup), tips bullet journaling, rekomendasi alat tulis, dan produktivitas harian.",
  alternates: {
    canonical: "https://viennastationery.my.id/journal",
  },
  openGraph: {
    title: "Vienna Journal — Catatan Kreatif & Inspirasi Meja Belajar",
    description: "Cerita, tips desk setup, panduan binder, dan refleksi kreatif dari tim Vienna Stationery.",
    url: "https://viennastationery.my.id/journal",
  },
};

export default function JournalLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
