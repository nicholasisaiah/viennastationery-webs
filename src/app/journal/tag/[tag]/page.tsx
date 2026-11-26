import React from "react";
import { Metadata } from "next";
import { ARTICLES_DATA } from "@/data/articles";
import { TagPageClient } from "./TagPageClient";

interface TagPageProps {
  params: Promise<{ tag: string }>;
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag).replace("#", "").toLowerCase();
  return {
    title: {
      absolute: `Topik #${decodedTag.toUpperCase()} — Vienna Journal`,
    },
    description: `Jelajahi kumpulan artikel Vienna Journal dengan topik #${decodedTag}.`,
    alternates: {
      canonical: `https://viennastationery.my.id/journal/tag/${encodeURIComponent(decodedTag)}`,
    },
  };
}

export async function generateStaticParams() {
  const allTags = new Set<string>();
  ARTICLES_DATA.forEach((art) => {
    art.tags?.forEach((t) => allTags.add(t.replace("#", "").toLowerCase()));
  });
  return Array.from(allTags).map((tag) => ({ tag }));
}

export default async function JournalTagPage({ params }: TagPageProps) {
  const { tag } = await params;
  const cleanTag = decodeURIComponent(tag).replace("#", "");

  const matchingArticles = ARTICLES_DATA.filter((art) =>
    art.tags?.some((t) => t.toLowerCase().includes(cleanTag.toLowerCase()))
  );

  return <TagPageClient cleanTag={cleanTag} matchingArticles={matchingArticles} />;
}
