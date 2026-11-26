import type { Metadata } from "next";
import {
  Outfit,
  Playfair_Display,
  Fredoka,
  Nunito,
  Comfortaa,
  Caveat,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { Analytics } from "@vercel/analytics/next";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

const comfortaa = Comfortaa({
  variable: "--font-comfortaa",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://viennastationery.my.id"),
  title: {
    default: "Vienna Stationery — Momen Sehari-hari yang Sedikit Lebih Indah",
    template: "%s — Vienna Stationery",
  },
  description:
    "Stationery estetik untuk para pemimpi, perencana, dan mereka yang menemukan keindahan dalam detail-detail kecil kehidupan sehari-hari. Jelajahi jurnal, notebook, washi tape, dan lainnya.",
  keywords: [
    "stationery estetik",
    "stationery aesthetic",
    "jurnal stationery Indonesia",
    "notebook aesthetic Indonesia",
    "washi tape",
    "bullet journal Indonesia",
    "stationery online Indonesia",
    "Vienna stationery",
    "desk setup estetik",
    "tips journaling",
    "stationery shopee",
    "alat tulis estetik",
    "binder setup",
    "stationery murah aesthetic",
    "notebook pastel",
  ],
  authors: [{ name: "Vienna Creative Team" }],
  creator: "Vienna Stationery",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://viennastationery.my.id",
    siteName: "Vienna Stationery",
    title: "Vienna Stationery — Momen Sehari-hari yang Sedikit Lebih Indah",
    description:
      "Stationery estetik untuk para pemimpi, perencana, dan mereka yang menemukan keindahan dalam detail-detail kecil.",
    images: [
      {
        url: "https://down-id.img.susercontent.com/file/id-11134207-82251-mjrwywfom8ef33.webp",
        width: 1200,
        height: 630,
        alt: "Vienna Stationery — Alat Tulis & Jurnal Estetik",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vienna Stationery — Alat Tulis & Jurnal Estetik",
    description: "Stationery estetik untuk momen sehari-hari yang lebih indah.",
    images: ["https://down-id.img.susercontent.com/file/id-11134207-82251-mjrwywfom8ef33.webp"],
  },
  alternates: {
    canonical: "https://viennastationery.my.id",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://viennastationery.my.id/#organization",
      name: "Vienna Stationery",
      url: "https://viennastationery.my.id",
      logo: {
        "@type": "ImageObject",
        url: "https://viennastationery.my.id/images/vienna-logo.png",
      },
      sameAs: ["https://id.shp.ee/JDMuodop"],
    },
    {
      "@type": "WebSite",
      "@id": "https://viennastationery.my.id/#website",
      url: "https://viennastationery.my.id",
      name: "Vienna Stationery",
      publisher: {
        "@id": "https://viennastationery.my.id/#organization",
      },
      inLanguage: ["id-ID", "en-US"],
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`
        ${outfit.variable}
        ${playfair.variable}
        ${fredoka.variable}
        ${nunito.variable}
        ${comfortaa.variable}
        ${caveat.variable}
        h-full antialiased
      `}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <LanguageProvider>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
