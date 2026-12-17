import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="pt-40 pb-28 max-w-2xl mx-auto px-4 text-center">
      <p className="text-[10px] tracking-[0.26em] uppercase text-[var(--accent-gold)] mb-3">
        ERROR 404
      </p>
      <h1 className="font-display text-5xl sm:text-6xl tracking-[0.1em] uppercase mb-4">
        SILHOUETTE NOT FOUND
      </h1>
      <p className="text-xs sm:text-sm text-[var(--text-muted)] mb-8 leading-relaxed">
        The page or silhouette you are looking for has moved or does not exist
        in our current archive.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link href="/" className="btn btn--solid">
          Return Home
        </Link>
        <Link href="/collections/shop-all" className="btn btn--ghost">
          Shop All
        </Link>
      </div>
    </div>
  );
}

