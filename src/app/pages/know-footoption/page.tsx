import Image from "next/image";
import Link from "next/link";

export default function KnowFootOptionPage() {
  return (
    <div className="pt-28 pb-24">
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center border-b border-[var(--border)] overflow-hidden">
        <Image
          src="/products/shoe-27.jpg"
          alt="House of FootOption"
          fill
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/70 to-[#0B0B0B]/80" />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 lg:px-10 py-20">
          <p className="text-[10px] tracking-[0.26em] uppercase text-[var(--accent-gold)] mb-4">
            HOUSE OF FOOTOPTION
          </p>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl tracking-[0.08em] uppercase max-w-3xl leading-tight">
            Power isn&apos;t inherited. It&apos;s walked.
          </h1>
          <p className="mt-6 text-xs sm:text-sm text-[var(--text-muted)] max-w-xl leading-relaxed">
            Born from the belief that every step is a declaration of intent.
            FootOption crafts unisex architectural footwear — dark, disciplined,
            and engineered to outlast trends.
          </p>
        </div>
      </section>

      {/* Pillars */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-10 py-20 grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-[var(--border)]">
        <div className="border border-[var(--border)] bg-[var(--bg-elevated)] p-8">
          <p className="text-[10px] tracking-[0.22em] uppercase text-[var(--accent-gold)] mb-3">
            01 / ARCHITECTURE
          </p>
          <h2 className="font-display text-2xl tracking-[0.1em] uppercase mb-3">
            MONOLITHIC FORM
          </h2>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            Every last is sculpted for unisex proportion — balancing commanding
            outsole volume with razor-clean upper lines.
          </p>
        </div>
        <div className="border border-[var(--border)] bg-[var(--bg-elevated)] p-8">
          <p className="text-[10px] tracking-[0.22em] uppercase text-[var(--accent-gold)] mb-3">
            02 / MATERIALS
          </p>
          <h2 className="font-display text-2xl tracking-[0.1em] uppercase mb-3">
            RAW PRECISION
          </h2>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            Full-grain leathers, water-repellent brushed suede, nitrogen-infused
            midsoles, and silver-ion breathable linings.
          </p>
        </div>
        <div className="border border-[var(--border)] bg-[var(--bg-elevated)] p-8">
          <p className="text-[10px] tracking-[0.22em] uppercase text-[var(--accent-gold)] mb-3">
            03 / COMMAND
          </p>
          <h2 className="font-display text-2xl tracking-[0.1em] uppercase mb-3">
            UNISEX IN SPIRIT
          </h2>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            No loud logos. No seasonal gimmicks. Only silhouettes built for
            those who move with quiet authority.
          </p>
        </div>
      </section>

      {/* Policies */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-10 py-16 grid grid-cols-1 md:grid-cols-2 gap-10">
        <div id="shipping">
          <h3 className="text-xs tracking-[0.18em] uppercase text-[var(--accent-gold)] mb-2">
            Orders &amp; Shipping
          </h3>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            All orders dispatch within 24–48 business hours. Complimentary
            express delivery on orders above ₹4,999 across India.
          </p>
        </div>
        <div id="refund">
          <h3 className="text-xs tracking-[0.18em] uppercase text-[var(--accent-gold)] mb-2">
            Returns &amp; Size Exchange
          </h3>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            Unworn pairs in original vault packaging qualify for a 14-day
            complimentary size exchange or full refund.
          </p>
        </div>
        <div id="cancellation">
          <h3 className="text-xs tracking-[0.18em] uppercase text-[var(--accent-gold)] mb-2">
            Cancellation Policy
          </h3>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            Orders can be cancelled before dispatch by writing to
            support@footoption.store with your order ID.
          </p>
        </div>
        <div id="privacy">
          <h3
            id="terms"
            className="text-xs tracking-[0.18em] uppercase text-[var(--accent-gold)] mb-2"
          >
            Privacy &amp; Terms
          </h3>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            Operated by FootOption Lifestyle Private Limited. Customer data is
            encrypted and never shared with third-party brokers.
          </p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 lg:px-10 pt-6">
        <Link href="/collections/shop-all" className="btn btn--solid">
          Explore All Silhouettes
        </Link>
      </div>
    </div>
  );
}

