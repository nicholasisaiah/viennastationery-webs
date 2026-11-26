import React from "react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES_DATA } from "@/data/articles";
import { ARTICLE_BODIES } from "@/data/articleBodies";
import { WashiTape } from "@/components/ui/WashiTape";
import { CtaFooterSection } from "@/components/layout/CtaFooterSection";
import { ArticleHeader } from "@/components/article/ArticleHeader";
import {
  ReadingProgressBar,
  StickySocialSidebar,
  PullQuote,
  PolaroidGallery,
  AuthorBox,
  CommentsSection,
  JsonLd,
  ArticleBodyClient,
  MoreStoriesSection,
} from "@/components/article";

interface ArticleDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ArticleDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES_DATA.find((a) => a.slug === slug);
  if (!article) return { title: "Artikel Tidak Ditemukan" };

  const baseUrl = "https://viennastationery.my.id";

  // Use Indonesian title/excerpt from TRANSLATIONS if available, else fall back to English
  let idTitle = article.title;
  let idExcerpt = article.excerpt;
  try {
    const { TRANSLATIONS } = await import("@/data/translations");
    const idArticles = (TRANSLATIONS.id.articles as unknown) as Record<string, { title: string; excerpt: string; category: string }>;
    if (idArticles[slug]) {
      idTitle = idArticles[slug].title;
      idExcerpt = idArticles[slug].excerpt;
    }
  } catch {
    // fall through
  }

  const parsedDate = new Date(article.date);
  const isoDate = isNaN(parsedDate.getTime()) ? undefined : parsedDate.toISOString();

  return {
    title: {
      absolute: `${idTitle} — Vienna Journal`,
    },
    description: idExcerpt,
    alternates: {
      canonical: `${baseUrl}/journal/${article.slug}`,
      languages: {
        "id-ID": `${baseUrl}/journal/${article.slug}`,
        "en-US": `${baseUrl}/journal/${article.slug}`,
      },
    },
    openGraph: {
      title: idTitle,
      description: idExcerpt,
      url: `${baseUrl}/journal/${article.slug}`,
      type: "article",
      locale: "id_ID",
      publishedTime: isoDate,
      authors: [article.author],
      tags: article.tags,
      images: [
        {
          url: article.image.startsWith("http") ? article.image : `${baseUrl}${article.image}`,
          width: 1200,
          height: 630,
          alt: idTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: idTitle,
      description: idExcerpt,
    },
  };
}

export async function generateStaticParams() {
  return ARTICLES_DATA.map((article) => ({ slug: article.slug }));
}

export default async function ArticleDetailPage({ params }: ArticleDetailPageProps) {
  const { slug } = await params;
  const article = ARTICLES_DATA.find((a) => a.slug === slug);
  if (!article) notFound();

  // Get unique body content for this slug
  const bodyData = ARTICLE_BODIES.find((b) => b.slug === slug);

  const relatedArticles = ARTICLES_DATA.filter((a) => a.slug !== slug)
    .sort((a, b) => (a.category === article.category ? -1 : 1))
    .slice(0, 3);

  const galleryItems = [
    {
      src: "https://down-id.img.susercontent.com/file/id-11134207-81ztl-msqk1ko1rdvpd6@resize_w900_nl.webp",
      alt: "Stationery desk detail",
      caption: "Small details make the big difference.",
      borderVariant: "pink" as const,
    },
    {
      src: "https://down-id.img.susercontent.com/file/id-11134207-82250-mi9txcomultv17@resize_w900_nl.webp",
      alt: "Color palette swatches",
      caption: "Curating your color palette.",
      borderVariant: "lavender" as const,
    },
  ];

  return (
    <div className="min-h-screen bg-vienna-cream flex flex-col justify-between font-nunito relative">
      <JsonLd article={article} />
      <ReadingProgressBar />

      <div>
        {/* 1. ARTICLE HEADER — bilingual client component */}
        <ArticleHeader article={article} />

        {/* 2. GRID: SIDEBAR + MAIN CONTENT */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6 items-start mb-16">

          {/* Sidebar — component handles desktop/mobile rendering internally */}
          <div className="lg:self-start">
            <StickySocialSidebar slug={slug} />
          </div>

          {/* Main Article Column */}
          <div className="max-w-2xl mx-auto w-full space-y-8">

            {/* Hero Image */}
            <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden shadow-medium bg-vienna-offwhite">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 65vw"
              />
              <div className="absolute -bottom-2 left-8 z-10">
                <WashiTape color="pink" width="75px" rotation={-4} />
              </div>
            </div>

            {/* Article Body — bilingual via ArticleBodyClient */}
            <div className="prose prose-vienna max-w-none text-vienna-text-dark text-base sm:text-lg leading-[1.8] space-y-6 pt-4">
              {bodyData ? (
                <ArticleBodyClient slug={slug} sections={bodyData.sections} />
              ) : (
                <p className="first-letter:font-fredoka first-letter:text-6xl first-letter:font-bold first-letter:text-vienna-rose first-letter:float-left first-letter:mr-3.5 first-letter:leading-none first-letter:mt-1">
                  {article.excerpt}
                </p>
              )}

              {/* Gallery shown for all articles */}
              <PolaroidGallery items={galleryItems} />
            </div>

            {/* Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-6 border-t border-vienna-lavender/50">
                {article.tags.map((tagStr) => {
                  const tagClean = tagStr.replace("#", "");
                  return (
                    <Link
                      key={tagStr}
                      href={`/journal/tag/${encodeURIComponent(tagClean.toLowerCase())}`}
                      className="px-3.5 py-1.5 bg-white text-vienna-text-muted hover:text-vienna-rose font-outfit font-bold text-xs uppercase tracking-wider rounded-pill border border-vienna-lavender hover:border-vienna-rose shadow-xs transition-colors duration-200"
                    >
                      #{tagClean.toUpperCase()}
                    </Link>
                  );
                })}
              </div>
            )}

            {/* Author Box */}
            <AuthorBox
              name={article.author}
              role={article.authorRole}
              avatar={article.authorAvatar}
            />

            {/* Real Comments (Firebase) */}
            <CommentsSection slug={slug} />
          </div>
        </div>

        <MoreStoriesSection articles={relatedArticles} />
      </div>

      <CtaFooterSection />
    </div>
  );
}
