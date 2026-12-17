import { notFound } from "next/navigation";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <div className="pt-32 lg:pt-36 pb-24 max-w-[1440px] mx-auto px-4 lg:px-10">
      <ProductDetailClient product={product} />

      <section className="mt-24 pt-16 border-t border-[var(--border)]">
        <p className="text-[10px] tracking-[0.22em] uppercase text-[var(--accent-gold)] mb-2">
          COMPLETE THE ROTATION
        </p>
        <h2 className="font-display text-2xl sm:text-3xl tracking-[0.12em] uppercase mb-10">
          YOU MAY ALSO COMMAND
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

