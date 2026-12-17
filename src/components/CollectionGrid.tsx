"use client";

import React, { useEffect, useMemo, useState } from "react";
import type { Product } from "@/data/products";
import { loadAdminProducts } from "@/data/adminStore";
import { ProductCard } from "./ProductCard";

const FILTER_TABS = [
  { key: "all", label: "ALL" },
  { key: "flagship", label: "FLAGSHIP" },
  { key: "runner", label: "RUNNERS" },
  { key: "court", label: "COURT" },
  { key: "skate", label: "SKATE" },
  { key: "gift-set", label: "GIFT SETS" },
  { key: "combo", label: "COMBOS" },
];

export function CollectionGrid({
  products,
  showCategoryFilters = true,
}: {
  products: Product[];
  showCategoryFilters?: boolean;
}) {
  const [liveProducts, setLiveProducts] = useState<Product[]>(products);
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">(
    "featured"
  );

  useEffect(() => {
    if (!showCategoryFilters) {
      setLiveProducts(products);
      return;
    }
    const sync = () => setLiveProducts(loadAdminProducts());
    sync();
    window.addEventListener("footoption:store-updated", sync);
    return () => window.removeEventListener("footoption:store-updated", sync);
  }, [products, showCategoryFilters]);

  const filtered = useMemo(() => {
    const base =
      activeCategory === "all"
        ? liveProducts
        : liveProducts.filter((p) => p.category === activeCategory);

    if (sortBy === "price-asc") {
      return [...base].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...base].sort((a, b) => b.price - a.price);
    }
    return base;
  }, [liveProducts, activeCategory, sortBy]);

  return (
    <div>
      {/* Filter & Sort Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-8 border-b border-[var(--border)]">
        {showCategoryFilters ? (
          <div className="flex flex-wrap items-center gap-2">
            {FILTER_TABS.map((tab) => {
              const active = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveCategory(tab.key)}
                  className={`px-4 py-2 text-[10px] tracking-[0.16em] uppercase border transition-colors ${
                    active
                      ? "bg-[var(--text)] text-[var(--bg)] border-[var(--text)]"
                      : "bg-transparent text-[var(--text-muted)] border-[var(--border)] hover:text-[var(--text)] hover:border-[var(--text)]/50"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="text-[11px] tracking-[0.16em] uppercase text-[var(--text-muted)]">
            {filtered.length} SILHOUETTES
          </p>
        )}

        <div className="flex items-center gap-3 self-end md:self-auto">
          <span className="text-[10px] tracking-[0.16em] uppercase text-[var(--text-muted)]">
            SORT:
          </span>
          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")
            }
            className="bg-[var(--bg-elevated)] border border-[var(--border)] px-3 py-2 text-[11px] tracking-[0.12em] uppercase text-[var(--text)] focus:outline-none focus:border-[var(--accent-gold)]"
          >
            <option value="featured">FEATURED</option>
            <option value="price-asc">PRICE: LOW TO HIGH</option>
            <option value="price-desc">PRICE: HIGH TO LOW</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="py-20 text-center border border-[var(--border)]">
          <p className="font-display text-2xl tracking-[0.12em] uppercase mb-2">
            NO SILHOUETTES FOUND
          </p>
          <p className="text-xs text-[var(--text-muted)] tracking-[0.08em]">
            Try selecting a different filter above.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

