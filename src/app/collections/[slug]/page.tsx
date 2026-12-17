import { notFound } from "next/navigation";
import {
  COLLECTION_META,
  getProductsByCollection,
} from "@/data/products";
import { CollectionGrid } from "@/components/CollectionGrid";

export function generateStaticParams() {
  return Object.keys(COLLECTION_META).map((slug) => ({ slug }));
}

export default async function CollectionPage({
  params,
}: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const meta = COLLECTION_META[slug];
  if (!meta) notFound();

  const products = getProductsByCollection(slug);

  return (
    <div className="pt-32 lg:pt-36 pb-24 max-w-[1440px] mx-auto px-4 lg:px-10">
      <header className="mb-12">
        <p className="text-[10px] tracking-[0.24em] uppercase text-[var(--accent-gold)] mb-3">
          {meta.subtitle}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-[0.1em] uppercase mb-4">
          {meta.title}
        </h1>
        <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-2xl leading-relaxed">
          {meta.description}
        </p>
      </header>

      <CollectionGrid
        products={products}
        showCategoryFilters={slug === "shop-all"}
      />
    </div>
  );
}

