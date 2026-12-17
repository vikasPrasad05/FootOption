"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { AnnouncementBar } from "./AnnouncementBar";

const SILHOUETTES_DROPDOWN = [
  { label: "GAMBIT", href: "/products/gambit" },
  { label: "CREST", href: "/products/crest" },
  { label: "THRONE", href: "/products/throne" },
  { label: "REGAL", href: "/products/regal" },
  { label: "NOBLE", href: "/products/noble" },
  { label: "ORION", href: "/products/orion" },
  { label: "THE LEGACY VAULT", href: "/products/the-legacy-vault-set" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { totalItems, openCart, openSearch, openInnerCircle } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSilhouettesOpen, setMobileSilhouettesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  const solidBg = !isHome || scrolled;

  if (pathname.startsWith("/admin")) return null;

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      <AnnouncementBar />

      <div
        className={`transition-colors duration-300 border-b ${
          solidBg
            ? "bg-[#FFFFFF]/95 backdrop-blur-md border-[var(--border)]"
            : "bg-white/75 backdrop-blur-sm border-transparent"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 lg:px-10 h-16 lg:h-[72px] flex items-center justify-between gap-4">
          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 -ml-2 text-[var(--text)] hover:text-[var(--accent-gold)] transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Wordmark */}
          <Link
            href="/"
            className="font-display text-xl sm:text-2xl tracking-[0.18em] uppercase text-[var(--text)] hover:text-[var(--accent-gold)] transition-colors whitespace-nowrap"
          >
            FOOTOPTION
          </Link>

          {/* Desktop Primary Nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7"
          >
            <Link
              href="/collections/gift-sets"
              className="text-[11px] tracking-[0.12em] uppercase text-[var(--text)]/90 hover:text-[var(--accent-gold)] transition-colors whitespace-nowrap"
            >
              Gift Sets
            </Link>
            <Link
              href="/pages/face-to-face"
              className="text-[11px] tracking-[0.12em] uppercase text-[var(--accent-gold)] font-medium hover:text-[var(--text)] transition-colors whitespace-nowrap"
            >
              NEW LAUNCH
            </Link>
            <Link
              href="/collections/shop-all"
              className="text-[11px] tracking-[0.12em] uppercase text-[var(--text)]/90 hover:text-[var(--accent-gold)] transition-colors whitespace-nowrap"
            >
              Shop All
            </Link>

            {/* Silhouettes Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                className="flex items-center gap-1 text-[11px] tracking-[0.12em] uppercase text-[var(--text)]/90 hover:text-[var(--accent-gold)] transition-colors py-2 whitespace-nowrap"
                aria-expanded={dropdownOpen}
              >
                Silhouettes
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 top-full pt-1 w-56">
                  <div className="bg-[var(--bg-elevated)] border border-[var(--border)] py-2 shadow-2xl">
                    {SILHOUETTES_DROPDOWN.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-5 py-2.5 text-[11px] tracking-[0.14em] uppercase text-[var(--text)]/85 hover:text-[var(--accent-gold)] hover:bg-white/[0.03] transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/collections/combos"
              className="text-[11px] tracking-[0.12em] uppercase text-[var(--text)]/90 hover:text-[var(--accent-gold)] transition-colors whitespace-nowrap"
            >
              Combos
            </Link>
            <Link
              href="/pages/know-footoption"
              className="text-[11px] tracking-[0.12em] uppercase text-[var(--text)]/90 hover:text-[var(--accent-gold)] transition-colors whitespace-nowrap"
            >
              Know FootOption
            </Link>
            <Link
              href="/pages/loyalty-account"
              className="text-[11px] tracking-[0.12em] uppercase text-[var(--text)]/90 hover:text-[var(--accent-gold)] transition-colors whitespace-nowrap"
            >
              The Inner Circle
            </Link>
          </nav>

          {/* Right Utility */}
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/collections/shop-all"
              className="hidden xl:inline-flex items-center justify-center h-9 px-5 border border-[var(--text)]/60 text-[10px] tracking-[0.16em] uppercase text-[var(--text)] hover:bg-[var(--text)] hover:text-[var(--bg)] transition-colors"
            >
              Buy Now
            </Link>

            <button
              type="button"
              onClick={openSearch}
              className="p-2 text-[var(--text)] hover:text-[var(--accent-gold)] transition-colors"
              aria-label="Search silhouettes"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <Link
              href="/account"
              className="hidden sm:inline-flex p-2 text-[var(--text)] hover:text-[var(--accent-gold)] transition-colors"
              aria-label="My Orders & Account"
            >
              <User className="w-[18px] h-[18px]" />
            </Link>

            <button
              type="button"
              onClick={openCart}
              className="relative p-2 -mr-2 text-[var(--text)] hover:text-[var(--accent-gold)] transition-colors"
              aria-label={`Open cart (${totalItems} items)`}
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              {totalItems > 0 && (
                <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 flex items-center justify-center bg-[var(--accent-gold)] text-[var(--bg)] text-[10px] font-semibold leading-none">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-full max-w-xs bg-[var(--bg)] border-r border-[var(--border)] h-full flex flex-col justify-between p-6 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[var(--border)]">
                <span className="font-display text-lg tracking-[0.18em] uppercase">
                  FOOTOPTION
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-[var(--text-muted)] hover:text-[var(--text)]"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-4">
                <Link
                  href="/collections/gift-sets"
                  className="text-xs tracking-[0.14em] uppercase py-1"
                >
                  Gift Sets
                </Link>
                <Link
                  href="/pages/face-to-face"
                  className="text-xs tracking-[0.14em] uppercase text-[var(--accent-gold)] py-1"
                >
                  NEW LAUNCH
                </Link>
                <Link
                  href="/collections/shop-all"
                  className="text-xs tracking-[0.14em] uppercase py-1"
                >
                  Shop All
                </Link>

                <div>
                  <button
                    type="button"
                    onClick={() => setMobileSilhouettesOpen((v) => !v)}
                    className="w-full flex items-center justify-between text-xs tracking-[0.14em] uppercase py-1"
                  >
                    <span>Silhouettes</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileSilhouettesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileSilhouettesOpen && (
                    <div className="mt-2 pl-4 flex flex-col gap-2.5 border-l border-[var(--border)]">
                      {SILHOUETTES_DROPDOWN.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="text-[11px] tracking-[0.14em] uppercase text-[var(--text-muted)] hover:text-[var(--text)]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  href="/collections/combos"
                  className="text-xs tracking-[0.14em] uppercase py-1"
                >
                  Combos
                </Link>
                <Link
                  href="/pages/know-footoption"
                  className="text-xs tracking-[0.14em] uppercase py-1"
                >
                  Know FootOption
                </Link>
                <Link
                  href="/pages/loyalty-account"
                  className="text-xs tracking-[0.14em] uppercase py-1"
                >
                  The Inner Circle
                </Link>
                <Link
                  href="/account"
                  className="text-xs tracking-[0.14em] uppercase py-1"
                >
                  My Orders &amp; Account
                </Link>
                <Link
                  href="/track-order"
                  className="text-xs tracking-[0.14em] uppercase py-1"
                >
                  Track Order
                </Link>
              </div>
            </div>

            <div className="pt-6 border-t border-[var(--border)] flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openInnerCircle();
                }}
                className="btn btn--ghost w-full"
              >
                Join Inner Circle
              </button>
              <Link
                href="/collections/shop-all"
                className="btn btn--solid w-full"
              >
                Buy Now
              </Link>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}

