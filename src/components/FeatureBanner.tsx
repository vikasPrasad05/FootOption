import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";

export function FeatureBanner({
  product,
  align = "left",
  verticalAlign = "center",
  imageFit = "cover",
  naturalHeight = false,
  theme = "dark",
  bannerImage,
}: {
  product: Product;
  align?: "left" | "right";
  verticalAlign?: "center" | "top";
  imageFit?: "cover" | "contain";
  naturalHeight?: boolean;
  theme?: "dark" | "light";
  bannerImage?: string;
}) {
  const isRight = align === "right";
  const isTop = verticalAlign === "top";
  const isContain = imageFit === "contain";
  const isLight = theme === "light";
  const src = bannerImage ?? product.primaryImage;

  const textColor = isLight ? "text-[#111111]" : "text-[var(--text)]";
  const subTextColor = isLight ? "text-[#333333]" : "text-[var(--text)]/90";
  const eyebrowColor = isLight ? "text-[#8A6D35]" : "text-[var(--accent-gold)]";
  const ctaBorder = isLight
    ? "border-[#111111] hover:text-[#8A6D35] hover:border-[#8A6D35]"
    : "border-[var(--accent-gold)] hover:text-[var(--accent-gold)]";

  return (
    <section
      className={`relative w-full ${
        naturalHeight
          ? ""
          : `min-h-[76vh] lg:min-h-[88vh] flex ${
              isTop ? "items-start" : "items-end lg:items-center"
            }`
      } overflow-hidden border-b border-[var(--border)] group`}
    >
      <Link
        href={`/products/${product.slug}`}
        aria-label={`Explore ${product.name}`}
        className="absolute inset-0 z-10"
      />

      {/* Background visual */}
      {naturalHeight ? (
        <div className="w-full bg-[#ECEBE8]">
          <Image
            src={src}
            alt={product.name}
            width={1600}
            height={2000}
            className="w-full h-auto block"
          />
        </div>
      ) : (
        <div
          className={`absolute inset-0 ${
            isContain
              ? isLight
                ? "bg-[#FFFFFF]"
                : "bg-[#000000]"
              : "bg-[#0B0B0B]"
          }`}
        >
          {isContain ? (
            <div
              className={`relative w-full h-full ${
                isLight
                  ? "lg:w-[82%] mx-auto"
                  : "lg:w-[50%] lg:ml-[10%]"
              }`}
            >
              <Image
                src={src}
                alt={product.name}
                fill
                className={`object-contain ${
                  isLight ? "object-center p-8 sm:p-12 lg:p-16" : "object-center p-12 sm:p-16 lg:p-20"
                }`}
              />
            </div>
          ) : (
            <Image
              src={src}
              alt={product.name}
              fill
              className="object-cover object-center"
            />
          )}
        </div>
      )}

      {/* Content */}
      <div
        className={`${
          naturalHeight
            ? `absolute inset-x-0 ${
                isTop ? "top-0 pt-12 sm:pt-20 lg:pt-28" : "bottom-0 pb-16"
              }`
            : `relative ${
                isTop ? "pt-14 sm:pt-20 lg:pt-24 pb-16" : "py-16 lg:py-24"
              }`
        } z-20 pointer-events-none max-w-[1440px] w-full mx-auto px-6 lg:px-12`}
      >
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 items-center gap-8 ${
            isRight ? "lg:text-right" : ""
          }`}
        >
          <div
            className={`lg:col-span-5 ${
              isRight ? "lg:col-start-8" : "lg:col-start-1"
            }`}
          >
            <p
              className={`text-[11px] tracking-[0.22em] uppercase ${eyebrowColor} mb-3`}
            >
              {product.notes.join(" · ")}
            </p>
            <h2
              className={`font-display text-5xl sm:text-6xl lg:text-7xl tracking-[0.1em] uppercase ${textColor} leading-none`}
            >
              {product.name}
            </h2>
            {product.tagline && (
              <p
                className={`mt-4 font-display text-lg sm:text-xl lg:text-2xl tracking-[0.14em] uppercase ${subTextColor}`}
              >
                {product.tagline}
              </p>
            )}
            <div className="mt-8 pointer-events-auto inline-block">
              <Link
                href={`/products/${product.slug}`}
                className={`text-xs tracking-[0.2em] uppercase ${textColor} border-b pb-1.5 transition-colors ${ctaBorder}`}
              >
                EXPLORE {product.name}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
