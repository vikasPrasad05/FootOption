import Image from "next/image";
import Link from "next/link";
import {
  FLAGSHIP_BANNER_ORDER,
  getProductBySlug,
  type Product,
} from "@/data/products";
import { ProductRail } from "@/components/ProductRail";
import { FeatureBanner } from "@/components/FeatureBanner";
import { JustArrivedSection } from "@/components/JustArrivedSection";

export default function HomePage() {
  const bannerProducts = FLAGSHIP_BANNER_ORDER.map((slug) =>
    getProductBySlug(slug)
  ).filter((p): p is Product => Boolean(p));

  return (
    <div className="w-full">
      {/* 1. Full-Screen Cinematic Hero */}
      <section className="relative w-full h-[100svh] min-h-[640px] flex items-end justify-center overflow-hidden border-b border-[var(--border)]">
        <div className="absolute inset-0 bg-[#FFFFFF]">
          <Image
            src="/hero-banner.jpg"
            alt="FootOption Flagship Lineup"
            fill
            priority
            className="object-cover object-center"
          />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 lg:px-10 pb-10 sm:pb-14 text-center reveal-up">
          <Link
            href="/collections/shop-all"
            className="inline-block text-xs tracking-[0.22em] uppercase text-[#0B0B0B] font-medium border-b border-[#0B0B0B] pb-1.5 hover:text-[var(--accent-gold)] hover:border-[var(--accent-gold)] transition-colors"
          >
            Discover
          </Link>
        </div>
      </section>

      {/* 2. Just Arrived (Bold move. Calm finish.) */}
      <JustArrivedSection />

      {/* 3. Product Rail / Carousel (6 Flagship Silhouettes) */}
      <ProductRail />

      {/* 4. Alternating Fragrance-Style Feature Banners */}
      {bannerProducts
        .filter((p) => p.slug !== "noble" && p.slug !== "gambit")
        .map((product, idx) => {
          const isThrone = product.slug === "throne";
          const isOrion = product.slug === "orion";
          const isRegal = product.slug === "regal";
          const isCrest = product.slug === "crest";
          return (
            <FeatureBanner
              key={product.id}
              product={product}
              align={
                isThrone || isOrion || isCrest
                  ? "right"
                  : isRegal
                    ? "left"
                    : idx % 2 === 0
                      ? "left"
                      : "right"
              }
              verticalAlign={
                isThrone || isOrion || isCrest || isRegal ? "top" : "center"
              }
              imageFit={isThrone || isCrest ? "contain" : "cover"}
              naturalHeight={isOrion}
              theme={isOrion || isCrest ? "light" : "dark"}
              bannerImage={
                isThrone
                  ? "/throne-banner.png"
                  : isOrion
                    ? "/orion-banner.jpg"
                    : isRegal
                      ? "/regal-banner.jpg"
                      : isCrest
                        ? "/crest-banner.png"
                        : undefined
              }
            />
          );
        })}

      {/* 5. Brand Banner */}
      <section className="relative w-full min-h-[85vh] lg:min-h-[95vh] flex items-center overflow-hidden">
        <Image
          src="/brand-banner.jpg"
          alt="Know FootOption"
          fill
          className="object-cover object-[center_72%]"
        />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 lg:px-10 py-24">
          <div className="max-w-2xl">
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#0B0B0B] font-semibold mb-4">
              THE HOUSE
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-7xl tracking-[0.08em] uppercase leading-tight mb-8 text-[#0B0B0B]">
              Power isn&apos;t inherited. It&apos;s walked.
            </h2>
            <Link
              href="/pages/know-footoption"
              className="inline-flex items-center justify-center h-12 px-7 text-xs font-medium tracking-[0.14em] uppercase border border-[#0B0B0B] text-[#0B0B0B] hover:bg-[#0B0B0B] hover:text-[#F5F1EA] transition-colors"
            >
              KNOW FOOTOPTION
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
