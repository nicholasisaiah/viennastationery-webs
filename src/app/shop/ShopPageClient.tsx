"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ProductCard } from "@/components/ui/ProductCard";
import { PRODUCTS_DATA, PRODUCT_CATEGORIES } from "@/data/products";
import { CtaFooterSection } from "@/components/layout/CtaFooterSection";
import { WashiTape } from "@/components/ui/WashiTape";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/contexts/LanguageContext";


export function ShopPageClient() {
  const { t, lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("newest");
  const [sortOpen, setSortOpen] = useState(false);

  const CATEGORIES = [
    { key: "ALL", label: t("shop.categories.all") },
    ...PRODUCT_CATEGORIES.map((cat) => ({ key: cat, label: cat })),
  ];

  const SORT_OPTIONS = [
    { label: t("shop.sortNewest"), value: "newest" },
    { label: t("shop.sortPriceAsc"), value: "price-asc" },
    { label: t("shop.sortPriceDesc"), value: "price-desc" },
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Filter
  let filtered = PRODUCTS_DATA.filter((p) => {
    const matchCategory = activeCategory === "ALL" || p.category === activeCategory;
    if (!matchCategory) return false;
    if (!normalizedQuery) return true;
    return (
      p.name.toLowerCase().includes(normalizedQuery) ||
      p.category.toLowerCase().includes(normalizedQuery) ||
      p.shortDescription.toLowerCase().includes(normalizedQuery)
    );
  });

  // Sort
  filtered = [...filtered].sort((a, b) => {
    if (sortBy === "newest") return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    return 0;
  });

  return (
    <div className="min-h-screen bg-vienna-cream flex flex-col justify-between font-nunito">
      <div>

        {/* ── 1. HERO ────────────────── */}
        <section
          className="relative overflow-hidden bg-vienna-paper-gray paper-texture py-16 md:py-24 text-center px-4"
          aria-label="Shop hero"
        >
          <div className="max-w-2xl mx-auto relative z-10 space-y-4">
            <span className="inline-block text-vienna-rose font-outfit text-xs font-bold uppercase tracking-widest px-4 py-1.5 bg-white/90 rounded-pill shadow-soft">
              {t("shop.badge")}
            </span>
            <h1 className="font-fredoka font-bold text-vienna-text-heading text-4xl sm:text-5xl md:text-6xl">
              {t("shop.headline1")}{" "}
              <span className="text-vienna-rose-light">♡</span>
            </h1>
            <p className="font-nunito text-vienna-text-muted text-sm sm:text-base max-w-md mx-auto leading-relaxed">
              {t("shop.sub")}
            </p>
          </div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
            <WashiTape color="pink" width="120px" rotation={0} />
          </div>
        </section>

        {/* ── 2. CATEGORY FILTER + SORT BAR ────────────────────────── */}
        <div className="sticky top-16 md:top-[72px] z-30 bg-white/95 backdrop-blur-md border-b border-vienna-lavender/40 shadow-soft">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            {/* Category pills — horizontal scroll with thin scrollbar */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 category-scroll" role="tablist" aria-label="Product categories">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.key}
                  role="tab"
                  aria-selected={activeCategory === cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`
                    flex-shrink-0 px-4 py-1.5 rounded-pill
                    font-outfit text-[11px] font-bold uppercase tracking-wider
                    transition-colors duration-200 border cursor-pointer whitespace-nowrap
                    ${
                      activeCategory === cat.key
                        ? "bg-vienna-rose text-white border-vienna-rose"
                        : "bg-white text-vienna-text-muted border-vienna-lavender hover:bg-vienna-lavender-light hover:text-vienna-text-heading"
                    }
                  `}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 flex-shrink-0 relative w-full sm:w-auto justify-between sm:justify-end">
              {/* Real-time Search Input */}
              <div className="relative flex-1 sm:w-52 md:w-64">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-vienna-text-muted pointer-events-none"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={lang === "id" ? "Cari produk..." : "Search products..."}
                  aria-label={lang === "id" ? "Cari produk stationery" : "Search stationery products"}
                  className="w-full pl-9 pr-7 py-2 rounded-lg border border-vienna-lavender bg-white text-vienna-text-dark text-xs font-nunito placeholder:text-vienna-text-light focus:outline-none focus:ring-2 focus:ring-vienna-rose/40 hover:border-vienna-rose/50 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label={lang === "id" ? "Hapus pencarian" : "Clear search"}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-vienna-text-muted hover:text-vienna-rose text-xs cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>

              <span className="font-outfit text-[11px] font-bold text-vienna-text-muted uppercase tracking-wider hidden lg:block">
                {t("shop.sortLabel")}
              </span>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setSortOpen(!sortOpen)}
                  className="font-outfit text-xs font-medium text-vienna-text-dark bg-white border border-vienna-lavender rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-vienna-rose/40 cursor-pointer flex items-center gap-2 min-w-[160px] justify-between hover:border-vienna-rose/50 transition-colors"
                  aria-haspopup="listbox"
                  aria-expanded={sortOpen}
                >
                  <span>{SORT_OPTIONS.find((o) => o.value === sortBy)?.label}</span>
                  <svg className={`w-3.5 h-3.5 text-vienna-text-muted transition-transform duration-200 ${sortOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </button>
                {sortOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setSortOpen(false)} />
                    <ul
                      role="listbox"
                      className="absolute right-0 top-full mt-1 z-50 bg-white border border-vienna-lavender rounded-lg shadow-medium py-1 min-w-[180px] overflow-hidden"
                    >
                      {SORT_OPTIONS.map((opt) => (
                        <li
                          key={opt.value}
                          role="option"
                          aria-selected={sortBy === opt.value}
                          onClick={() => { setSortBy(opt.value); setSortOpen(false); }}
                          className={`
                            px-4 py-2 font-outfit text-xs font-medium cursor-pointer transition-colors duration-150
                            ${sortBy === opt.value
                              ? "bg-vienna-rose text-white"
                              : "text-vienna-text-dark hover:bg-vienna-blush hover:text-vienna-text-heading"
                            }
                          `}
                        >
                          {opt.label}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ── 3. PRODUCT GRID ──────────────────────────────────────── */}
        <section
          className="py-12 md:py-16"
          aria-label={`${activeCategory} products`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Results count */}
            <p className="font-outfit text-xs font-bold text-vienna-text-muted uppercase tracking-wider mb-6">
              {t("shop.showing")} {filtered.length} {t("shop.of")} {PRODUCTS_DATA.length} {t("shop.products")}
              {activeCategory !== "ALL" && (
                <> {t("shop.in")} <span className="text-vienna-rose">{CATEGORIES.find(c => c.key === activeCategory)?.label}</span></>
              )}
            </p>

            {filtered.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {filtered.map((product) => (
                  <ProductCard
                    key={product.id}
                    href={`/shop/${product.slug}`}
                    name={product.name}
                    price={product.price}
                    originalPrice={product.originalPrice}
                    image={product.image}
                    variants={product.variants}
                    badge={product.badge}
                    shopeeUrl={product.shopeeUrl}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 space-y-4">
                <p className="text-4xl">🌸</p>
                <p className="font-outfit font-bold text-vienna-text-heading">
                  {t("shop.emptyTitle")}
                </p>
                <p className="font-nunito text-sm text-vienna-text-muted">
                  {t("shop.emptyDesc")}
                </p>
                <button
                  onClick={() => {
                    setActiveCategory("ALL");
                    setSearchQuery("");
                  }}
                  className="font-outfit text-xs font-bold text-vienna-rose uppercase tracking-wider underline underline-offset-4 cursor-pointer"
                >
                  {t("shop.showAll")}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ── 4. SHOPEE CTA ────────────────────────────────────────── */}
        <section
          className="py-16 bg-vienna-paper-gray paper-texture border-t border-vienna-lavender/30"
          aria-label="Shop on Shopee"
        >
          <div className="max-w-2xl mx-auto px-4 text-center space-y-5">
            <span className="inline-block text-vienna-rose font-outfit text-xs font-bold uppercase tracking-widest px-4 py-1.5 bg-white rounded-pill shadow-soft">
              {t("shop.badge")}
            </span>
            <h2 className="font-outfit font-bold text-vienna-text-heading text-2xl sm:text-3xl">
              {t("shop.ctaHeadline")}
            </h2>
            <p className="font-nunito text-vienna-text-muted text-sm sm:text-base max-w-md mx-auto">
              {t("shop.ctaDesc")}
            </p>
            <Button href="https://id.shp.ee/JDMuodop" variant="primary" size="lg" ariaLabel={t("shop.visitShopee")}>
              {t("shop.visitShopee")}
            </Button>
          </div>
        </section>

      </div>

      <CtaFooterSection />
    </div>
  );
}
