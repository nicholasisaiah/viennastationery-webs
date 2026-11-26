"use client";

import React from "react";
import Link from "next/link";
import { Article } from "@/data/articles";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { CtaFooterSection } from "@/components/layout/CtaFooterSection";
import { useLanguage } from "@/contexts/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";

interface TagPageClientProps {
  cleanTag: string;
  matchingArticles: Article[];
}

export function TagPageClient({ cleanTag, matchingArticles }: TagPageClientProps) {
  const { lang } = useLanguage();
  const idArticles = (TRANSLATIONS.id.articles as unknown) as Record<
    string,
    { title: string; excerpt: string; category: string }
  >;

  const localizedArticles = matchingArticles.map((art) => {
    if (lang !== "id") return art;
    const tr = idArticles[art.slug];
    return {
      ...art,
      title: tr?.title ?? art.title,
      excerpt: tr?.excerpt ?? art.excerpt,
      category: tr?.category ?? art.category,
    };
  });

  return (
    <div className="min-h-screen bg-vienna-cream flex flex-col justify-between font-nunito">
      <div>
        <section className="py-16 bg-vienna-paper-gray paper-texture text-center px-4 border-b border-vienna-lavender">
          <div className="max-w-3xl mx-auto space-y-3">
            <span className="text-vienna-rose font-outfit text-xs font-bold uppercase tracking-widest px-4 py-1.5 bg-white rounded-pill shadow-soft">
              {lang === "id" ? "FILTER TOPIK" : "TAG FILTER"}
            </span>
            <h1 className="font-fredoka font-bold text-vienna-text-heading text-3xl sm:text-4xl md:text-5xl">
              #{cleanTag.toUpperCase()} <span className="text-vienna-rose-light">♡</span>
            </h1>
            <p className="font-nunito text-vienna-text-muted text-sm sm:text-base max-w-lg mx-auto">
              {lang === "id"
                ? `Ditemukan ${localizedArticles.length} artikel dengan topik #${cleanTag.toLowerCase()}.`
                : `Found ${localizedArticles.length} stories tagged with #${cleanTag.toLowerCase()}.`}
            </p>
          </div>
        </section>

        <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <span className="font-outfit text-xs font-bold text-vienna-text-muted uppercase tracking-wider">
              {lang === "id" ? "ARTIKEL TERKAIT" : "TAGGED STORIES"}
            </span>
            <Link
              href="/journal"
              className="font-outfit text-xs font-bold text-vienna-rose uppercase tracking-widest hover:underline"
            >
              {lang === "id" ? "← KEMBALI KE JURNAL" : "← BACK TO JOURNAL"}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {localizedArticles.map((art) => (
              <ArticleCard
                key={art.id}
                title={art.title}
                category={art.category}
                excerpt={art.excerpt}
                image={art.image}
                href={`/journal/${art.slug}`}
                readTime={art.readTime}
                date={art.date}
              />
            ))}
          </div>
        </section>
      </div>

      <CtaFooterSection />
    </div>
  );
}
