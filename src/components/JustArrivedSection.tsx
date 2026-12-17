"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { formatINR, getProductBySlug, type Product } from "@/data/products";

export function JustArrivedSection() {
  const { addToCart } = useStore();

  const crest = getProductBySlug("crest");
  const gambit = getProductBySlug("gambit");
  const featured = [crest, gambit].filter((p): p is Product => Boolean(p));

  if (featured.length === 0) return null;

  return (
    <section
      aria-label="Just Arrived"
      className="w-full bg-[#F7F6F3] text-[#111111] py-16 lg:py-24 px-4 lg:px-10"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Centered Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-4 h-[1px] bg-[#999999]" />
            <p className="text-[10px] tracking-[0.24em] uppercase text-[#666666] font-medium">
              JUST ARRIVED
            </p>
            <span className="w-4 h-[1px] bg-[#999999]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.02em] text-[#111111] leading-tight">
            Bold move. Calm finish.
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm text-[#777777] tracking-[0.02em]">
            Introducing Crest &amp; Gambit
          </p>
        </div>

        {/* 2-Column Featured Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
          {featured.map((product) => (
            <article
              key={product.id}
              className="group bg-white flex flex-col border border-black/[0.06]"
            >
              <Link
                href={`/products/${product.slug}`}
                className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#ECEAE4] block"
              >
                <span className="absolute top-4 left-4 z-10 bg-[#1B261E] text-white text-[10px] font-medium tracking-[0.16em] uppercase px-2.5 py-1">
                  NEW
                </span>
                <Image
                  src={product.primaryImage}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </Link>

              <div className="p-6 flex flex-col gap-4">
                <div className="flex items-baseline justify-between gap-4">
                  <Link
                    href={`/products/${product.slug}`}
                    className="text-xl sm:text-2xl font-medium tracking-[-0.01em] text-[#111111] hover:text-[#C9A45C] transition-colors"
                  >
                    {product.name.charAt(0) +
                      product.name.slice(1).toLowerCase()}{" "}
                    <span className="text-sm font-normal text-[#555555]">
                      (UK 6–11)
                    </span>
                  </Link>

                  <div className="flex items-baseline gap-2 shrink-0">
                    {product.compareAtPrice && (
                      <span className="text-xs text-[#999999] line-through">
                        {formatINR(product.compareAtPrice)}
                      </span>
                    )}
                    <span className="text-base font-semibold text-[#111111]">
                      {formatINR(product.price)}
                    </span>
                  </div>
                </div>

                <p className="text-[10px] tracking-[0.16em] uppercase text-[#777777] -mt-2">
                  {product.notes.join(" · ")}
                </p>

                <button
                  type="button"
                  onClick={() => addToCart(product, "UK 9", true)}
                  className="w-full sm:w-56 h-11 bg-[#0B0B0B] text-white text-[10px] font-medium tracking-[0.18em] uppercase hover:bg-[#242424] transition-colors cursor-pointer"
                >
                  ADD TO CART
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

