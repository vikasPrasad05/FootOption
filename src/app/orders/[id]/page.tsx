"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  CheckCircle2,
  Package,
  Truck,
  Clock,
  XCircle,
  ArrowRight,
} from "lucide-react";
import { formatINR } from "@/data/products";
import {
  cancelCustomerOrder,
  getOrderById,
  type AdminOrder,
  type OrderStatus,
} from "@/data/adminStore";

const STEPS: { key: OrderStatus; label: string; desc: string }[] = [
  { key: "PENDING", label: "Order Placed", desc: "Awaiting confirmation" },
  { key: "PROCESSING", label: "Preparing", desc: "Quality check & vault packing" },
  { key: "SHIPPED", label: "In Transit", desc: "Dispatched via express courier" },
  { key: "DELIVERED", label: "Delivered", desc: "Signed & received" },
];

export default function OrderConfirmationPage() {
  const params = useParams<{ id: string }>();
  const orderId = params?.id ?? "";
  const [order, setOrder] = useState<AdminOrder | null | undefined>(undefined);
  const [showCancelBox, setShowCancelBox] = useState(false);
  const [cancelReason, setCancelReason] = useState("Ordered by mistake");

  useEffect(() => {
    const sync = () => {
      setOrder(getOrderById(orderId) ?? null);
    };
    sync();
    window.addEventListener("footoption:store-updated", sync);
    return () => window.removeEventListener("footoption:store-updated", sync);
  }, [orderId]);

  if (order === undefined) {
    return (
      <div className="pt-40 pb-28 text-center text-xs tracking-[0.18em] uppercase text-[var(--text-muted)]">
        Loading Order Details...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="pt-40 pb-28 max-w-xl mx-auto px-4 text-center">
        <p className="text-[10px] tracking-[0.22em] uppercase text-[var(--accent-gold)] mb-3">
          ORDER NOT FOUND
        </p>
        <h1 className="font-display text-4xl tracking-[0.1em] uppercase mb-4">
          {orderId}
        </h1>
        <p className="text-xs text-[var(--text-muted)] mb-8">
          We could not locate an order with that ID. Double check your order
          reference or browse the collection.
        </p>
        <Link href="/track-order" className="btn btn--solid">
          Try Another Order ID
        </Link>
      </div>
    );
  }

  const currentStepIdx = STEPS.findIndex((s) => s.key === order.status);
  const isCancelled = order.status === "CANCELLED";
  const canCancel =
    order.status === "PENDING" || order.status === "PROCESSING";

  const handleConfirmCancel = () => {
    const updated = cancelCustomerOrder(order.id, cancelReason);
    if (updated) {
      setOrder(updated);
    }
    setShowCancelBox(false);
  };

  return (
    <div className="pt-32 lg:pt-36 pb-24 max-w-[1140px] mx-auto px-4 lg:px-10">
      {/* Header */}
      <div className="border-b border-[var(--border)] pb-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 text-[var(--accent-gold)] mb-3">
            {isCancelled ? (
              <XCircle className="w-5 h-5 text-red-600" />
            ) : (
              <CheckCircle2 className="w-5 h-5" />
            )}
            <span className="text-[10px] tracking-[0.22em] uppercase font-semibold">
              {isCancelled ? "ORDER CANCELLED" : "ORDER CONFIRMED"}
            </span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl tracking-[0.1em] uppercase">
            ORDER {order.id}
          </h1>
          <p className="text-xs text-[var(--text-muted)] mt-2">
            Placed on {order.createdAt} · Payment: {order.paymentMethod}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {canCancel && (
            <button
              type="button"
              onClick={() => setShowCancelBox((v) => !v)}
              className="h-12 px-6 border border-[#991B1B] text-[#991B1B] text-xs tracking-[0.14em] uppercase hover:bg-[#991B1B] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              Cancel Order
            </button>
          )}
          <Link href="/collections/shop-all" className="btn btn--ghost">
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Cancel Order Confirmation Box */}
      {showCancelBox && canCancel && (
        <div className="border border-[#991B1B]/40 bg-[#FFF5F5] p-6 mb-8 space-y-4">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#991B1B]">
            CONFIRM ORDER CANCELLATION
          </p>
          <p className="text-xs text-[#555555]">
            Cancelling will immediately release your reserved inventory and
            halt dispatch.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <select
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              className="flex-1 px-3.5 py-2.5 bg-[#FFFFFF] border border-[var(--border)] text-xs focus:outline-none"
            >
              <option value="Ordered by mistake">Ordered by mistake</option>
              <option value="Wrong UK size selected">
                Wrong UK size selected
              </option>
              <option value="Need to change delivery address">
                Need to change delivery address
              </option>
              <option value="Delivery taking too long">
                Delivery taking too long
              </option>
            </select>
            <button
              type="button"
              onClick={handleConfirmCancel}
              className="px-6 py-2.5 bg-[#991B1B] text-[#FFFFFF] text-xs tracking-[0.14em] uppercase cursor-pointer hover:bg-[#7F1D1D]"
            >
              Confirm Cancel
            </button>
            <button
              type="button"
              onClick={() => setShowCancelBox(false)}
              className="px-5 py-2.5 border border-[var(--border)] bg-[#FFFFFF] text-xs tracking-[0.14em] uppercase cursor-pointer"
            >
              Keep Order
            </button>
          </div>
        </div>
      )}

      {isCancelled && order.cancelReason && (
        <div className="border border-[#991B1B]/30 bg-[#FFF5F5] p-5 mb-8 text-xs text-[#991B1B]">
          <strong>Order Cancelled:</strong> {order.cancelReason}
        </div>
      )}

      {/* Live Fulfillment Timeline */}
      {!isCancelled && (
        <div className="border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8 mb-10">
          <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--accent-gold)] mb-6">
            LIVE FULFILLMENT STATUS
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
            {STEPS.map((step, idx) => {
              const reached = idx <= currentStepIdx;
              return (
                <div
                  key={step.key}
                  className={`border-t-2 pt-4 ${
                    reached ? "border-[#111111]" : "border-[var(--border)]"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    {idx === 0 && <Clock className="w-4 h-4" />}
                    {idx === 1 && <Package className="w-4 h-4" />}
                    {idx === 2 && <Truck className="w-4 h-4" />}
                    {idx === 3 && <CheckCircle2 className="w-4 h-4" />}
                    <span
                      className={`text-xs tracking-[0.12em] uppercase font-medium ${
                        reached ? "text-[#111111]" : "text-[var(--text-muted)]"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Items */}
        <div className="lg:col-span-7 border border-[var(--border)] p-6">
          <h2 className="text-xs tracking-[0.18em] uppercase text-[var(--text-muted)] mb-5">
            SILHOUETTES IN THIS ORDER
          </h2>
          <ul className="divide-y divide-[var(--border)]">
            {order.items.map((item, idx) => (
              <li
                key={idx}
                className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 bg-[#F4F3EF] border border-[var(--border)] shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium tracking-[0.1em] uppercase">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                      Size: {item.size} · Qty: {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-medium">
                  {formatINR(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Shipping & Totals */}
        <div className="lg:col-span-5 space-y-6">
          <div className="border border-[var(--border)] p-6">
            <h2 className="text-xs tracking-[0.18em] uppercase text-[var(--text-muted)] mb-3">
              SHIPPING TO
            </h2>
            <p className="text-sm font-medium">{order.customerName}</p>
            <p className="text-xs text-[var(--text-muted)] mt-1">
              {order.address}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              {order.city}, {order.state} — {order.pincode}
            </p>
            <p className="text-xs text-[var(--text-muted)] mt-2">
              {order.phone} · {order.email}
            </p>
          </div>

          <div className="border border-[var(--border)] bg-[var(--bg-elevated)] p-6 space-y-2.5 text-xs">
            <div className="flex justify-between text-[var(--text-muted)]">
              <span>Subtotal</span>
              <span>{formatINR(order.subtotal)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-[#1B261E] font-medium">
                <span>Discount ({order.promoCode})</span>
                <span>−{formatINR(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[var(--text-muted)]">
              <span>Shipping</span>
              <span>
                {order.shippingFee === 0 ? "FREE" : formatINR(order.shippingFee)}
              </span>
            </div>
            <div className="pt-3 border-t border-[var(--border)] flex justify-between text-base font-semibold">
              <span>Total Paid</span>
              <span>{formatINR(order.total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

