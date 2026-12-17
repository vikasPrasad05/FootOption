"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { formatINR, type Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useStore();

  return (
    <article className="group flex flex-col bg-[var(--bg-elevated)] border border-[var(--border)]">
      {/* Single Product Image — Full Shoe Visible */}
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-square w-full overflow-hidden bg-[#161616] block"
      >
        <Image
          src={product.primaryImage}
          alt={product.name}
          fill
          className="object-contain object-center"
        />
      </Link>

      {/* Details */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <Link
              href={`/products/${product.slug}`}
              className="font-display text-xl tracking-[0.12em] uppercase text-[var(--text)] hover:text-[var(--accent-gold)] transition-colors"
            >
              {product.name}
            </Link>
            <span className="text-xs tracking-[0.08em] text-[var(--accent-gold)] shrink-0">
              {formatINR(product.price)}
            </span>
          </div>
          <p className="mt-1.5 text-[10px] tracking-[0.18em] uppercase text-[var(--text-muted)]">
            {product.notes.join(" · ")}
          </p>
        </div>

        <button
          type="button"
          onClick={() => addToCart(product, "UK 9", true)}
          className="btn btn--ghost w-full"
        >
          Buy Now
        </button>
      </div>
    </article>
  );
}
