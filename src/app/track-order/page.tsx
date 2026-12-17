"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import { formatINR } from "@/data/products";
import { loadAdminOrders, type AdminOrder } from "@/data/adminStore";

export default function TrackOrderPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [recentOrders, setRecentOrders] = useState<AdminOrder[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    setRecentOrders(loadAdminOrders());
  }, []);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) return;
    const match = recentOrders.find(
      (o) =>
        o.id.toLowerCase() === q ||
        o.phone.replace(/\s+/g, "").endsWith(q.replace(/\s+/g, ""))
    );
    if (match) {
      setError("");
      router.push(`/orders/${match.id}`);
    } else {
      setError("No order matched that ID or phone number. Try e.g. FO-9042.");
    }
  };

  return (
    <div className="pt-32 lg:pt-40 pb-24 max-w-3xl mx-auto px-4 lg:px-10">
      <p className="text-[10px] tracking-[0.26em] uppercase text-[var(--accent-gold)] mb-3">
        SHIPMENT TRACKING
      </p>
      <h1 className="font-display text-4xl sm:text-5xl tracking-[0.1em] uppercase mb-4">
        TRACK YOUR ORDER
      </h1>
      <p className="text-xs sm:text-sm text-[var(--text-muted)] mb-8">
        Enter your FootOption Order ID (e.g. <strong>FO-9042</strong>) or
        10-digit mobile number to view live fulfillment status.
      </p>

      <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ENTER ORDER ID (E.G. FO-9042) OR PHONE"
            className="w-full pl-11 pr-4 h-12 border border-[var(--border)] bg-[var(--bg-elevated)] text-xs tracking-[0.12em] uppercase focus:outline-none focus:border-[#111111]"
          />
        </div>
        <button type="submit" className="btn btn--solid">
          <span>Track Order</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {error && <p className="text-xs text-red-600 mb-8">{error}</p>}

      {/* Recent Orders Quick Links */}
      <div className="mt-14 pt-8 border-t border-[var(--border)]">
        <h2 className="text-[11px] tracking-[0.18em] uppercase text-[var(--text-muted)] mb-5">
          RECENT ORDERS
        </h2>
        <div className="divide-y divide-[var(--border)] border border-[var(--border)]">
          {recentOrders.slice(0, 5).map((order) => (
            <Link
              key={order.id}
              href={`/orders/${order.id}`}
              className="flex items-center justify-between p-4 hover:bg-[var(--bg-elevated)] transition-colors text-xs"
            >
              <div>
                <p className="font-medium tracking-[0.08em]">{order.id}</p>
                <p className="text-[10px] text-[var(--text-muted)] mt-0.5">
                  {order.customerName} · {order.city}
                </p>
              </div>
              <div className="text-right">
                <p className="font-medium">{formatINR(order.total)}</p>
                <p className="text-[10px] tracking-[0.14em] uppercase text-[var(--accent-gold)] mt-0.5">
                  {order.status}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

