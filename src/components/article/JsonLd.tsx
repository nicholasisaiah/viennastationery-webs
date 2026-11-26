import React from "react";
import { Article } from "@/data/articles";

interface JsonLdProps {
  article: Article;
  baseUrl?: string;
}

export function JsonLd({ article, baseUrl = "https://viennastationery.my.id" }: JsonLdProps) {
  const articleUrl = `${baseUrl}/journal/${article.slug}`;
  const parsedDate = new Date(article.date);
  const isoDate = isNaN(parsedDate.getTime()) ? new Date().toISOString() : parsedDate.toISOString();

  const blogPostingData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    image: [article.image.startsWith("http") ? article.image : `${baseUrl}${article.image}`],
    datePublished: isoDate,
    dateModified: isoDate,
    author: {
      "@type": "Person",
      name: article.author,
      image: article.authorAvatar ? `${baseUrl}${article.authorAvatar}` : undefined,
    },
    publisher: {
      "@type": "Organization",
      name: "Vienna Stationery",
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/images/vienna-logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
  };

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Journal",
        item: `${baseUrl}/journal`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.category,
        item: `${baseUrl}/journal?kategori=${encodeURIComponent(article.category.toLowerCase())}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: article.title,
        item: articleUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
      />
    </>
  );
}
