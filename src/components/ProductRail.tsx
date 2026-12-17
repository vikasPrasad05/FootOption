"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HOME_RAIL_ORDER, getProductBySlug, type Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";

const AUTO_SLIDE_MS = 3500;

export function ProductRail() {
  const { addToCart } = useStore();

  const railProducts = HOME_RAIL_ORDER.map((slug) =>
    getProductBySlug(slug)
  ).filter((p): p is Product => Boolean(p));

  const [activeIndex, setActiveIndex] = useState(3); // Start on THRONE
  const [isPaused, setIsPaused] = useState(false);

  const total = railProducts.length;

  const handlePrev = useCallback(() => {
    setActiveIndex((i) => (i - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((i) => (i + 1) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % total);
    }, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [isPaused, total, activeIndex]);

  if (total === 0) return null;

  const activeProduct = railProducts[activeIndex];

  // Signed circular offset in range [-2, ..., +3] for 6 items
  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      aria-label="Signature Footwear Spotlight"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full bg-[#FFFFFF] text-[#111111] py-16 lg:py-24 overflow-hidden select-none"
    >
      <div className="relative max-w-[1440px] mx-auto px-4 lg:px-12">
        {/* Left Arrow */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous silhouette"
          className="absolute left-2 sm:left-6 top-[40%] -translate-y-1/2 z-30 p-2 text-[#111111] hover:opacity-60 transition-opacity cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6 stroke-[1.75]" />
        </button>

        {/* Right Arrow */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next silhouette"
          className="absolute right-2 sm:right-6 top-[40%] -translate-y-1/2 z-30 p-2 text-[#111111] hover:opacity-60 transition-opacity cursor-pointer"
        >
          <ChevronRight className="w-6 h-6 stroke-[1.75]" />
        </button>

        {/* Animated 3-Item Stage */}
        <div className="relative h-[300px] sm:h-[360px] lg:h-[420px] flex items-center justify-center">
          {railProducts.map((product, idx) => {
            const offset = getOffset(idx);
            const isCenter = offset === 0;
            const isLeft = offset === -1;
            const isRight = offset === 1;
            const isVisible = isCenter || isLeft || isRight;

            let transform = "translateX(0%) scale(0.45)";
            let opacity = 0;
            let zIndex = 0;

            if (isCenter) {
              transform = "translateX(0%) scale(1)";
              opacity = 1;
              zIndex = 20;
            } else if (isLeft) {
              transform = "translateX(-115%) scale(0.66)";
              opacity = 0.92;
              zIndex = 10;
            } else if (isRight) {
              transform = "translateX(115%) scale(0.66)";
              opacity = 0.92;
              zIndex = 10;
            } else if (offset < -1) {
              transform = "translateX(-210%) scale(0.45)";
              opacity = 0;
              zIndex = 0;
            } else if (offset > 1) {
              transform = "translateX(210%) scale(0.45)";
              opacity = 0;
              zIndex = 0;
            }

            return (
              <div
                key={product.id}
                style={{
                  transform,
                  opacity,
                  zIndex,
                  transition:
                    Math.abs(offset) >= 3
                      ? "none"
                      : "transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 600ms ease",
                }}
                className={`absolute w-64 sm:w-80 lg:w-[400px] aspect-square flex items-center justify-center ${
                  isVisible ? "pointer-events-auto" : "pointer-events-none"
                } ${!isCenter ? "hidden md:flex" : "flex"}`}
              >
                {isCenter ? (
                  <Link
                    href={`/products/${product.slug}`}
                    className="relative w-full h-full block"
                  >
                    <Image
                      src={`/spotlight/${product.slug}.png`}
                      alt={product.name}
                      fill
                      priority
                      className="object-contain p-2 drop-shadow-[0_24px_32px_rgba(0,0,0,0.16)]"
                    />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={isLeft ? handlePrev : handleNext}
                    aria-label={`Select ${product.name}`}
                    className="relative w-full h-full block cursor-pointer"
                  >
                    <Image
                      src={`/spotlight/${product.slug}.png`}
                      alt={product.name}
                      fill
                      className="object-contain p-4 drop-shadow-[0_18px_24px_rgba(0,0,0,0.12)]"
                    />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Active Item Info */}
        <div
          key={activeProduct.id}
          className="mt-4 flex flex-col items-center text-center animate-[fadeUpReveal_400ms_ease-out_both]"
        >
          <Link
            href={`/products/${activeProduct.slug}`}
            className="text-lg sm:text-xl font-medium tracking-[0.16em] uppercase text-[#111111] hover:text-[#C9A45C] transition-colors"
          >
            {activeProduct.name}
          </Link>
          <p className="mt-1.5 text-[10px] tracking-[0.2em] uppercase text-[#444444]">
            {activeProduct.notes.join(" · ")}
          </p>
          <button
            type="button"
            onClick={() => addToCart(activeProduct, "UK 9", true)}
            className="mt-5 h-10 px-6 bg-[#0B0B0B] text-white text-xs font-medium tracking-[0.06em] hover:bg-[#242424] transition-colors cursor-pointer"
          >
            Buy Now
          </button>
        </div>
      </div>
    </section>
  );
}
