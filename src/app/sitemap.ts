import { MetadataRoute } from "next";
import { ARTICLES_DATA } from "@/data/articles";
import { PRODUCTS_DATA } from "@/data/products";

const BASE_URL = "https://viennastationery.my.id";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/shop`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/journal`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/people-behind-this-web`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/journal/archive`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.75,
    },
  ];

  const articlePages: MetadataRoute.Sitemap = ARTICLES_DATA.map((article) => {
    const parsedDate = new Date(article.date);
    return {
      url: `${BASE_URL}/journal/${article.slug}`,
      lastModified: isNaN(parsedDate.getTime()) ? new Date() : parsedDate,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    };
  });

  const productPages: MetadataRoute.Sitemap = PRODUCTS_DATA.map((product) => {
    const parsedDate = new Date(product.dateAdded);
    return {
      url: `${BASE_URL}/shop/${product.slug}`,
      lastModified: isNaN(parsedDate.getTime()) ? new Date() : parsedDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    };
  });

  const allTags = new Set<string>();
  ARTICLES_DATA.forEach((art) => {
    art.tags?.forEach((t) => allTags.add(t.replace("#", "").toLowerCase()));
  });
  const tagPages: MetadataRoute.Sitemap = Array.from(allTags).map((tag) => ({
    url: `${BASE_URL}/journal/tag/${encodeURIComponent(tag)}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...articlePages, ...productPages, ...tagPages];
}
