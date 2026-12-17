import { getProductsByCollection } from "@/data/products";
import { CollectionGrid } from "@/components/CollectionGrid";

export default function NewLaunchPage() {
  const newLaunchProducts = getProductsByCollection("new-launch");

  return (
    <div className="pt-32 lg:pt-36 pb-24 max-w-[1440px] mx-auto px-4 lg:px-10">
      <header className="mb-12">
        <p className="text-[10px] tracking-[0.26em] uppercase text-[var(--accent-gold)] mb-3">
          NEW LAUNCH · FACE TO FACE DROP
        </p>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-[0.1em] uppercase mb-4">
          THE VANGUARD DROP
        </h1>
        <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-2xl leading-relaxed">
          Fresh from the FootOption design lab: obsidian full-grain platforms,
          triple-black carbon runners, and sculpted slip-ons.
        </p>
      </header>

      <CollectionGrid products={newLaunchProducts} showCategoryFilters={false} />
    </div>
  );
}

