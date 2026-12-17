"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ShieldCheck, Truck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR, type Product } from "@/data/products";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart } = useStore();
  const [selectedImage, setSelectedImage] = useState(product.gallery[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[3] || "UK 9");
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleAdd = () => {
    addToCart(product, selectedSize, true);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1600);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
      {/* Left: Gallery */}
      <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
        <div className="flex sm:flex-col gap-3 overflow-x-auto sm:w-20 shrink-0">
          {product.gallery.map((img, i) => (
            <button
              key={img + i}
              type="button"
              onClick={() => setSelectedImage(img)}
              className={`relative w-16 h-20 sm:w-20 sm:h-24 border bg-[#141414] shrink-0 overflow-hidden transition-colors ${
                selectedImage === img
                  ? "border-[var(--accent-gold)]"
                  : "border-[var(--border)] opacity-60 hover:opacity-100"
              }`}
            >
              <Image
                src={img}
                alt={`${product.name} thumbnail ${i + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>

        <div className="relative flex-1 aspect-square bg-[#F4F3EF] border border-[var(--border)] overflow-hidden">
          <Image
            src={selectedImage}
            alt={product.name}
            fill
            priority
            className="object-contain object-center"
          />
        </div>
      </div>

      {/* Right: Info & Actions */}
      <div className="lg:col-span-5 flex flex-col justify-center">
        <nav
          aria-label="Breadcrumb"
          className="text-[10px] tracking-[0.18em] uppercase text-[var(--text-muted)] mb-4"
        >
          <Link href="/" className="hover:text-[var(--text)]">
            HOME
          </Link>{" "}
          /{" "}
          <Link
            href="/collections/shop-all"
            className="hover:text-[var(--text)]"
          >
            SHOP ALL
          </Link>{" "}
          / <span className="text-[var(--accent-gold)]">{product.name}</span>
        </nav>

        <p className="text-[10px] tracking-[0.22em] uppercase text-[var(--accent-gold)] mb-2">
          {product.notes.join(" · ")}
        </p>

        <h1 className="font-display text-4xl sm:text-5xl tracking-[0.1em] uppercase mb-3">
          {product.name}
        </h1>

        {product.tagline && (
          <p className="font-display text-lg tracking-[0.12em] uppercase text-[var(--text-muted)] mb-5">
            {product.tagline}
          </p>
        )}

        <div className="flex items-baseline gap-4 pb-6 mb-6 border-b border-[var(--border)]">
          <span className="text-xl tracking-[0.08em] font-medium">
            {formatINR(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-sm text-[var(--text-muted)] line-through">
              {formatINR(product.compareAtPrice)}
            </span>
          )}
          <span className="text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)]">
            INCL. OF ALL TAXES
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[var(--text)]/85 leading-relaxed mb-8">
          {product.description}
        </p>

        {/* Size Selector */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] tracking-[0.16em] uppercase text-[var(--text-muted)]">
              SELECT SIZE (UNISEX UK)
            </span>
            <span className="text-[10px] tracking-[0.14em] uppercase text-[var(--accent-gold)]">
              SELECTED: {selectedSize}
            </span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {product.sizes.map((size) => {
              const active = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`h-11 text-xs tracking-[0.12em] uppercase border transition-colors ${
                    active
                      ? "bg-[var(--text)] text-[var(--bg)] border-[var(--text)] font-medium"
                      : "bg-transparent text-[var(--text)] border-[var(--border)] hover:border-[var(--accent-gold)]"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <button
            type="button"
            onClick={handleAdd}
            className="btn btn--solid flex-1"
          >
            {addedFeedback ? (
              <>
                <Check className="w-4 h-4" />
                <span>Added to Cart</span>
              </>
            ) : (
              "Buy Now"
            )}
          </button>
          <button
            type="button"
            onClick={() => addToCart(product, selectedSize, true)}
            className="btn btn--ghost flex-1"
          >
            Add to Bag
          </button>
        </div>

        {/* Craftsmanship */}
        <div className="border-t border-[var(--border)] pt-6">
          <h2 className="text-[11px] tracking-[0.18em] uppercase text-[var(--accent-gold)] mb-4">
            ARCHITECTURE &amp; CRAFT
          </h2>
          <ul className="space-y-2.5 text-xs text-[var(--text-muted)]">
            {product.craftsmanship.map((spec) => (
              <li key={spec} className="flex items-start gap-2.5">
                <span className="text-[var(--accent-gold)] mt-0.5">—</span>
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Guarantees */}
        <div className="mt-8 pt-6 border-t border-[var(--border)] grid grid-cols-2 gap-4 text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)]">
          <div className="flex items-center gap-2.5">
            <Truck className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
            <span>Free Express Over ₹4,999</span>
          </div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
            <span>14-Day Size Exchange</span>
          </div>
        </div>
      </div>
    </div>
  );
}

