"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS, formatINR, type Product } from "@/data/products";
import { loadAdminProducts } from "@/data/adminStore";

export function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState("");
  const [catalog, setCatalog] = useState<Product[]>(PRODUCTS);

  useEffect(() => {
    const sync = () => setCatalog(loadAdminProducts());
    sync();
    window.addEventListener("footoption:store-updated", sync);
    return () => window.removeEventListener("footoption:store-updated", sync);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    if (isSearchOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isSearchOpen, closeSearch]);

  if (!isSearchOpen) return null;

  const q = query.trim().toLowerCase();
  const results = q
    ? catalog.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.notes.some((n) => n.toLowerCase().includes(q)) ||
          p.category.toLowerCase().includes(q) ||
          (p.tagline && p.tagline.toLowerCase().includes(q))
      )
    : catalog.slice(0, 6);

  return (
    <div className="fixed inset-0 z-50 bg-[#FFFFFF]/95 backdrop-blur-md overflow-y-auto text-[#111111]">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-10 py-8">
        <div className="flex items-center justify-between pb-6 border-b border-[var(--border)]">
          <div className="flex items-center gap-4 flex-1">
            <Search className="w-5 h-5 text-[var(--accent-gold)] shrink-0" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="SEARCH SILHOUETTES, MATERIALS OR NOTES..."
              className="w-full bg-transparent text-sm sm:text-base tracking-[0.14em] uppercase text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={closeSearch}
            className="p-2 text-[var(--text-muted)] hover:text-[var(--text)]"
            aria-label="Close search"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="mt-8">
          <p className="text-[11px] tracking-[0.16em] uppercase text-[var(--text-muted)] mb-6">
            {q ? `${results.length} RESULTS` : "SIGNATURE SILHOUETTES"}
          </p>

          {results.length === 0 ? (
            <p className="text-sm text-[var(--text-muted)] py-12 text-center uppercase tracking-[0.12em]">
              No silhouettes matched &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
              {results.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  onClick={closeSearch}
                  className="group block border border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--accent-gold)] transition-colors"
                >
                  <div className="relative aspect-square overflow-hidden bg-[#F4F3EF]">
                    <Image
                      src={product.primaryImage}
                      alt={product.name}
                      fill
                      className="object-contain object-center"
                    />
                  </div>
                  <div className="p-3.5">
                    <h3 className="text-xs tracking-[0.14em] uppercase font-medium truncate">
                      {product.name}
                    </h3>
                    <p className="text-[10px] tracking-[0.12em] uppercase text-[var(--text-muted)] mt-1 truncate">
                      {product.notes.join(" · ")}
                    </p>
                    <p className="text-xs text-[var(--accent-gold)] mt-2">
                      {formatINR(product.price)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

