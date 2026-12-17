"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Minus, Plus, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/data/products";

export function CartDrawer() {
  const {
    cart,
    totalItems,
    subtotal,
    freeShippingThreshold,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const [checkingOut, setCheckingOut] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isCartOpen) return null;

  const remaining = Math.max(0, freeShippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleCheckout = () => {
    setCheckingOut(true);
    setTimeout(() => {
      setCheckingOut(false);
      setOrderPlaced(true);
      clearCart();
    }, 900);
  };

  const handleClose = () => {
    setOrderPlaced(false);
    closeCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
      />

      <aside
        aria-label="Shopping Cart"
        className="relative w-full max-w-md bg-[var(--bg-elevated)] border-l border-[var(--border)] h-full flex flex-col justify-between shadow-2xl animate-[fadeIn_200ms_ease-out]"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[var(--border)] flex items-center justify-between">
          <h2 className="font-display text-lg tracking-[0.14em] uppercase">
            My Cart ({totalItems})
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="p-1 text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        {!orderPlaced && (
          <div className="px-6 py-3.5 border-b border-[var(--border)] bg-[var(--bg)]/60">
            <div className="flex items-center justify-between text-[11px] tracking-[0.12em] uppercase mb-2">
              <span className="text-[var(--accent-gold)] font-medium">
                FREE SHIPPING
              </span>
              <span className="text-[var(--text-muted)]">
                {remaining === 0
                  ? "UNLOCKED — COMPLIMENTARY EXPRESS"
                  : `ADD ${formatINR(remaining)} MORE`}
              </span>
            </div>
            <div className="w-full h-[2px] bg-white/10">
              <div
                className="h-full bg-[var(--accent-gold)] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {orderPlaced ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <CheckCircle2 className="w-12 h-12 text-[var(--accent-gold)] mb-4" />
              <h3 className="font-display text-2xl tracking-[0.12em] uppercase mb-2">
                COMMAND CONFIRMED
              </h3>
              <p className="text-xs text-[var(--text-muted)] tracking-[0.06em] max-w-xs leading-relaxed mb-8">
                Your FootOption order has been queued with priority dispatch. A
                complimentary cedar shoe horn is included.
              </p>
              <Link
                href="/collections/shop-all"
                onClick={handleClose}
                className="btn btn--solid"
              >
                Continue Exploring
              </Link>
            </div>
          ) : cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-display text-xl tracking-[0.12em] uppercase mb-2">
                Your cart is empty
              </p>
              <p className="text-xs text-[var(--text-muted)] tracking-[0.08em] uppercase mb-8">
                Explore the collection to claim your pair.
              </p>
              <Link
                href="/collections/shop-all"
                onClick={handleClose}
                className="btn btn--solid"
              >
                Continue shopping
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--border)]">
              {cart.map((item) => (
                <li
                  key={`${item.product.id}-${item.size}`}
                  className="py-5 first:pt-0 flex gap-4"
                >
                  <Link
                    href={`/products/${item.product.slug}`}
                    onClick={handleClose}
                    className="relative w-20 h-24 bg-[#1B1B1B] border border-[var(--border)] shrink-0 overflow-hidden"
                  >
                    <Image
                      src={item.product.primaryImage}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${item.product.slug}`}
                          onClick={handleClose}
                          className="text-xs font-medium tracking-[0.12em] uppercase hover:text-[var(--accent-gold)] transition-colors truncate"
                        >
                          {item.product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(item.product.id, item.size)
                          }
                          className="text-[var(--text-muted)] hover:text-[var(--text)] p-0.5"
                          aria-label={`Remove ${item.product.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[10px] tracking-[0.12em] uppercase text-[var(--text-muted)] mt-1">
                        SIZE: {item.size}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[var(--border)]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.size, -1)
                          }
                          className="w-7 h-7 flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-xs">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.size, 1)
                          }
                          className="w-7 h-7 flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-xs font-medium tracking-[0.08em]">
                        {formatINR(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && !orderPlaced && (
          <div className="p-6 border-t border-[var(--border)] bg-[var(--bg)]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs tracking-[0.14em] uppercase text-[var(--text-muted)]">
                Subtotal
              </span>
              <span className="text-sm font-medium tracking-[0.08em]">
                {formatINR(subtotal)}
              </span>
            </div>
            <p className="text-[11px] text-[var(--text-muted)] mb-5">
              Complimentary cedar shoe care kit applied at checkout.
            </p>
            <button
              type="button"
              onClick={handleCheckout}
              disabled={checkingOut}
              className="btn btn--solid w-full"
            >
              {checkingOut ? (
                "Loading..."
              ) : (
                <>
                  <span>Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

