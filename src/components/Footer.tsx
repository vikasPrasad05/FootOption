"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

const FOOTER_COLUMNS = [
  {
    title: "Silhouettes",
    links: [
      { label: "Throne", href: "/products/throne" },
      { label: "Noble", href: "/products/noble" },
      { label: "Regal", href: "/products/regal" },
      { label: "Orion", href: "/products/orion" },
      { label: "Footwear Gift Set", href: "/collections/gift-sets" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Know FootOption", href: "/pages/know-footoption" },
      { label: "New Launch", href: "/pages/face-to-face" },
      { label: "The Inner Circle", href: "/pages/loyalty-account" },
      { label: "Track Order", href: "/track-order" },
      { label: "Shop All", href: "/collections/shop-all" },
      { label: "Admin Console", href: "/admin" },
    ],
  },
  {
    title: "Policy",
    links: [
      { label: "Privacy Policy", href: "/pages/know-footoption#privacy" },
      { label: "Terms & Conditions", href: "/pages/know-footoption#terms" },
      { label: "Orders & Shipping", href: "/pages/know-footoption#shipping" },
      { label: "Cancellation Policy", href: "/pages/know-footoption#cancellation" },
      { label: "Refund Policy", href: "/pages/know-footoption#refund" },
    ],
  },
];

export function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [openAcc, setOpenAcc] = useState<string | null>(null);

  if (pathname.startsWith("/admin")) return null;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#FFFFFF] text-[#111111] border-t border-[var(--border)] pt-16 pb-10">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-10">
        {/* Top Row: THE ONE & ONLY + Email Input */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-14 border-b border-[var(--border)]">
          <div>
            <p className="text-[10px] tracking-[0.22em] uppercase text-[var(--accent-gold)] mb-3">
              HOUSE OF FOOTOPTION
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-[0.1em] uppercase">
              THE ONE &amp; ONLY
            </h2>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="w-full md:w-auto md:min-w-[380px]"
          >
            {subscribed ? (
              <p className="text-xs tracking-[0.14em] uppercase text-[var(--accent-gold)] py-3.5 border-b border-[var(--accent-gold)]">
                YOU ARE ON THE LIST.
              </p>
            ) : (
              <div className="flex items-center border-b border-[var(--text)]/40 focus-within:border-[var(--accent-gold)] transition-colors">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ENTER EMAIL"
                  className="w-full bg-transparent py-3.5 text-xs tracking-[0.16em] uppercase text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none"
                />
                <button
                  type="submit"
                  className="text-[11px] tracking-[0.18em] uppercase text-[var(--accent-gold)] hover:text-[var(--text)] pl-4 py-3.5 transition-colors whitespace-nowrap"
                >
                  JOIN →
                </button>
              </div>
            )}
          </form>
        </div>

        {/* Columns (Accordion on Mobile) */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-4 gap-0 md:gap-10 border-b border-[var(--border)]">
          {FOOTER_COLUMNS.map((col) => {
            const isOpen = openAcc === col.title;
            return (
              <div
                key={col.title}
                className="border-b md:border-b-0 border-[var(--border)] py-4 md:py-0"
              >
                <button
                  type="button"
                  onClick={() => setOpenAcc(isOpen ? null : col.title)}
                  className="w-full flex items-center justify-between md:cursor-default text-left"
                >
                  <span className="text-[11px] tracking-[0.18em] uppercase text-[var(--text)] font-medium">
                    {col.title}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 md:hidden transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <ul
                  className={`mt-4 space-y-2.5 ${
                    isOpen ? "block" : "hidden md:block"
                  }`}
                >
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-xs tracking-[0.06em] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          {/* Contact Us Column */}
          <div className="py-4 md:py-0">
            <button
              type="button"
              onClick={() =>
                setOpenAcc(openAcc === "Contact Us" ? null : "Contact Us")
              }
              className="w-full flex items-center justify-between md:cursor-default text-left"
            >
              <span className="text-[11px] tracking-[0.18em] uppercase text-[var(--text)] font-medium">
                Contact Us
              </span>
              <ChevronDown
                className={`w-4 h-4 md:hidden transition-transform ${
                  openAcc === "Contact Us" ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`mt-4 space-y-3 ${
                openAcc === "Contact Us" ? "block" : "hidden md:block"
              }`}
            >
              <p className="text-xs tracking-[0.06em] text-[var(--text-muted)]">
                support@footoption.store
              </p>
              <p className="text-xs tracking-[0.06em] text-[var(--text-muted)]">
                WhatsApp:{" "}
                <a
                  href="https://wa.me/919217175575"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--accent-gold)] underline underline-offset-4 hover:text-[var(--text)]"
                >
                  REACH US HERE
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Social + Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6 text-[11px] tracking-[0.16em] uppercase text-[var(--text-muted)]">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--accent-gold)] transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--accent-gold)] transition-colors"
            >
              YouTube
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--accent-gold)] transition-colors"
            >
              Facebook
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--accent-gold)] transition-colors"
            >
              X
            </a>
            <span className="hidden md:inline text-[var(--text)]/40">
              @houseoffootoption
            </span>
          </div>

          <p className="text-[11px] tracking-[0.06em] text-[var(--text-muted)] text-center sm:text-right">
            &copy; 2026, All Rights Reserved by FootOption Lifestyle Private Limited
          </p>
        </div>
      </div>
    </footer>
  );
}

