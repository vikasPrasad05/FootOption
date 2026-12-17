"use client";

import React from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";

export default function LoyaltyAccountPage() {
  const { openInnerCircle } = useStore();

  return (
    <div className="pt-32 lg:pt-40 pb-24 max-w-[1440px] mx-auto px-4 lg:px-10">
      <div className="max-w-3xl">
        <p className="text-[10px] tracking-[0.26em] uppercase text-[var(--accent-gold)] mb-3">
          PRIVATE MEMBERSHIP
        </p>
        <h1 className="font-display text-4xl sm:text-6xl tracking-[0.1em] uppercase mb-6">
          THE INNER CIRCLE
        </h1>
        <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-10">
          Members of The Inner Circle receive 48-hour early access to numbered
          FootOption drops, complimentary cedar care kits, and invitations to
          private trunk showcases.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
          <div className="border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
            <p className="text-[10px] tracking-[0.18em] uppercase text-[var(--accent-gold)] mb-2">
              TIER 01
            </p>
            <h2 className="font-display text-xl tracking-[0.1em] uppercase mb-2">
              PRIORITY ACCESS
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              First claim on limited runs before public release.
            </p>
          </div>
          <div className="border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
            <p className="text-[10px] tracking-[0.18em] uppercase text-[var(--accent-gold)] mb-2">
              TIER 02
            </p>
            <h2 className="font-display text-xl tracking-[0.1em] uppercase mb-2">
              BESPOKE CARE
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Complimentary cedar shoe trees &amp; suede restoration kit.
            </p>
          </div>
          <div className="border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
            <p className="text-[10px] tracking-[0.18em] uppercase text-[var(--accent-gold)] mb-2">
              TIER 03
            </p>
            <h2 className="font-display text-xl tracking-[0.1em] uppercase mb-2">
              VAULT CREDITS
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Earn 5% back in vault credits on every pair claimed.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            onClick={openInnerCircle}
            className="btn btn--solid"
          >
            Join The Inner Circle
          </button>
          <Link href="/collections/shop-all" className="btn btn--ghost">
            Shop Collection
          </Link>
        </div>
      </div>
    </div>
  );
}

