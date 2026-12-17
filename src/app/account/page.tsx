"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, LogOut, MapPin, Package, User } from "lucide-react";
import { formatINR } from "@/data/products";
import {
  clearCustomerSession,
  getOrdersByCustomer,
  loadAdminClients,
  loadCustomerSession,
  saveCustomerSession,
  type AdminClient,
  type AdminOrder,
} from "@/data/adminStore";

export default function CustomerAccountPage() {
  const [session, setSession] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [identifierInput, setIdentifierInput] = useState("");
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [clientProfile, setClientProfile] = useState<AdminClient | null>(null);

  const loadForUser = (id: string) => {
    const userOrders = getOrdersByCustomer(id);
    setOrders(userOrders);

    const clean = id.trim().toLowerCase().replace(/\s+/g, "");
    const match = loadAdminClients().find((c) => {
      const phone = c.phone.replace(/\s+/g, "").toLowerCase();
      return (
        phone.endsWith(clean) ||
        phone === clean ||
        c.email.toLowerCase() === clean
      );
    });
    setClientProfile(match ?? null);
  };

  useEffect(() => {
    const saved = loadCustomerSession();
    if (saved) {
      setSession(saved);
      loadForUser(saved);
    }
    const sync = () => {
      const current = loadCustomerSession();
      if (current) loadForUser(current);
    };
    window.addEventListener("footoption:store-updated", sync);
    setHydrated(true);
    return () => window.removeEventListener("footoption:store-updated", sync);
  }, []);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifierInput.trim()) return;
    const val = identifierInput.trim();
    saveCustomerSession(val);
    setSession(val);
    loadForUser(val);
  };

  const handleSignOut = () => {
    clearCustomerSession();
    setSession(null);
    setOrders([]);
    setClientProfile(null);
    setIdentifierInput("");
  };

  if (!hydrated) {
    return (
      <div className="pt-40 pb-28 text-center text-xs tracking-[0.18em] uppercase text-[var(--text-muted)]">
        Loading Account...
      </div>
    );
  }

  if (!session) {
    return (
      <div className="pt-32 lg:pt-40 pb-24 max-w-md mx-auto px-4">
        <div className="border border-[var(--border)] bg-[var(--bg-elevated)] p-8 sm:p-10">
          <p className="text-[10px] tracking-[0.24em] uppercase text-[var(--accent-gold)] mb-2">
            CLIENT PORTAL
          </p>
          <h1 className="font-display text-3xl sm:text-4xl tracking-[0.1em] uppercase mb-3">
            MY ORDERS &amp; ACCOUNT
          </h1>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed mb-6">
            Enter the 10-digit mobile number or email used at checkout to view
            your order history, track shipments, or cancel pending orders.
          </p>

          <form onSubmit={handleSignIn} className="space-y-4">
            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-[var(--text-muted)] mb-2">
                Mobile Number or Email
              </label>
              <input
                type="text"
                required
                value={identifierInput}
                onChange={(e) => setIdentifierInput(e.target.value)}
                placeholder="9820144120 OR EMAIL"
                className="w-full px-4 py-3 bg-[#FFFFFF] border border-[var(--border)] text-xs focus:outline-none focus:border-[#111111]"
              />
            </div>

            <button type="submit" className="btn btn--solid w-full">
              Access My Orders
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-[var(--border)] text-center">
            <p className="text-[11px] text-[var(--text-muted)] mb-3">
              Have an Order ID? Track directly without signing in:
            </p>
            <Link
              href="/track-order"
              className="text-[11px] tracking-[0.16em] uppercase text-[#111111] underline underline-offset-4 hover:text-[var(--accent-gold)]"
            >
              Track by Order ID →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const latestOrder = orders[0];

  return (
    <div className="pt-32 lg:pt-36 pb-24 max-w-[1200px] mx-auto px-4 lg:px-10">
      {/* Header */}
      <div className="border-b border-[var(--border)] pb-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[10px] tracking-[0.24em] uppercase text-[var(--accent-gold)] mb-2">
            {clientProfile?.tier ?? "CLIENT ACCOUNT"}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl tracking-[0.1em] uppercase">
            {clientProfile?.name ?? latestOrder?.customerName ?? "WELCOME BACK"}
          </h1>
          <p className="text-xs text-[var(--text-muted)] mt-2">
            Signed in as <strong>{session}</strong>
          </p>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          className="btn btn--ghost self-start sm:self-auto"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Profile & Saved Address */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
            <div className="flex items-center gap-2.5 text-[10px] tracking-[0.18em] uppercase text-[var(--accent-gold)] mb-4">
              <User className="w-4 h-4" />
              <span>CLIENT SUMMARY</span>
            </div>
            <div className="space-y-2 text-xs">
              <p>
                <span className="text-[var(--text-muted)]">Total Orders:</span>{" "}
                <strong>{orders.length}</strong>
              </p>
              <p>
                <span className="text-[var(--text-muted)]">Total Spend:</span>{" "}
                <strong>
                  {formatINR(
                    orders
                      .filter((o) => o.status !== "CANCELLED")
                      .reduce((s, o) => s + o.total, 0)
                  )}
                </strong>
              </p>
              <p>
                <span className="text-[var(--text-muted)]">Tier:</span>{" "}
                <strong>{clientProfile?.tier ?? "STANDARD"}</strong>
              </p>
            </div>
          </div>

          {latestOrder && (
            <div className="border border-[var(--border)] p-6">
              <div className="flex items-center gap-2.5 text-[10px] tracking-[0.18em] uppercase text-[var(--text-muted)] mb-3">
                <MapPin className="w-4 h-4 text-[var(--accent-gold)]" />
                <span>SAVED DELIVERY ADDRESS</span>
              </div>
              <p className="text-xs font-medium">{latestOrder.customerName}</p>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                {latestOrder.address}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                {latestOrder.city}, {latestOrder.state} — {latestOrder.pincode}
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-2">
                {latestOrder.phone}
              </p>
            </div>
          )}
        </aside>

        {/* Right: My Orders List */}
        <div className="lg:col-span-8 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl tracking-[0.1em] uppercase flex items-center gap-2.5">
              <Package className="w-5 h-5 text-[var(--accent-gold)]" />
              <span>MY ORDERS ({orders.length})</span>
            </h2>
            <Link
              href="/collections/shop-all"
              className="text-[11px] tracking-[0.16em] uppercase underline underline-offset-4"
            >
              Shop New Drops
            </Link>
          </div>

          {orders.length === 0 ? (
            <div className="border border-[var(--border)] p-12 text-center">
              <p className="font-display text-2xl tracking-[0.1em] uppercase mb-2">
                NO ORDERS FOUND
              </p>
              <p className="text-xs text-[var(--text-muted)] mb-6">
                No orders matched &ldquo;{session}&rdquo; yet.
              </p>
              <Link href="/collections/shop-all" className="btn btn--solid">
                Explore Collection
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="border border-[var(--border)] bg-[#FFFFFF] p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[var(--border)]">
                    <div>
                      <p className="text-sm font-semibold tracking-[0.08em]">
                        {order.id}
                      </p>
                      <p className="text-[11px] text-[var(--text-muted)]">
                        Placed {order.createdAt} · {order.paymentMethod}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 text-[10px] tracking-[0.16em] uppercase border border-[var(--border)] bg-[var(--bg-elevated)]">
                        {order.status}
                      </span>
                      <span className="text-sm font-semibold">
                        {formatINR(order.total)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-5">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="relative w-12 h-12 bg-[#F4F3EF] border border-[var(--border)] shrink-0">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-contain"
                          />
                        </div>
                        <div className="text-xs">
                          <p className="font-medium uppercase">{item.name}</p>
                          <p className="text-[10px] text-[var(--text-muted)]">
                            {item.size} × {item.quantity} ·{" "}
                            {formatINR(item.price)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end">
                    <Link
                      href={`/orders/${order.id}`}
                      className="inline-flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-[#111111] border-b border-[#111111] pb-0.5 hover:text-[var(--accent-gold)] hover:border-[var(--accent-gold)]"
                    >
                      <span>View Details / Track / Cancel</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

