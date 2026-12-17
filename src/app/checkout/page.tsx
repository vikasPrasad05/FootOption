"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  CreditCard,
  Lock,
  ShieldCheck,
  Smartphone,
  Truck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/data/products";
import {
  getOrdersByCustomer,
  INITIAL_SETTINGS,
  loadCustomerSession,
  loadStoreSettings,
  recordStorefrontOrder,
  saveCustomerSession,
  type PaymentMethod,
  type StoreSettings,
} from "@/data/adminStore";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, subtotal, clearCart } = useStore();

  const [settings, setSettings] = useState<StoreSettings>(INITIAL_SETTINGS);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pincode, setPincode] = useState("");

  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState("");

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("UPI");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    setSettings(loadStoreSettings());
    const savedId = loadCustomerSession();
    if (savedId) {
      const prev = getOrdersByCustomer(savedId)[0];
      if (prev) {
        setName(prev.customerName);
        setEmail(prev.email);
        setPhone(prev.phone.replace(/\D/g, "").slice(-10));
        setAddress(prev.address);
        setCity(prev.city);
        setStateName(prev.state);
        setPincode(prev.pincode);
      }
    }
  }, []);

  const discount =
    appliedPromo && settings.promoDiscountPercent > 0
      ? Math.round((subtotal * settings.promoDiscountPercent) / 100)
      : 0;

  const afterDiscount = Math.max(0, subtotal - discount);
  const shippingFee =
    afterDiscount >= settings.freeShippingThreshold || subtotal === 0 ? 0 : 199;
  const grandTotal = afterDiscount + shippingFee;

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (code === settings.promoCode.toUpperCase()) {
      setAppliedPromo(code);
      setPromoError("");
    } else {
      setAppliedPromo(null);
      setPromoError(`Invalid code. Try ${settings.promoCode}`);
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const cleanDigits = phone.replace(/\D/g, "");
    if (cleanDigits.length < 10) {
      setFormError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (pincode.replace(/\D/g, "").length !== 6) {
      setFormError("Please enter a valid 6-digit PIN code.");
      return;
    }

    setFormError("");
    setSubmitting(true);

    const orderId = `FO-${Math.floor(9050 + Math.random() * 900)}`;

    setTimeout(() => {
      recordStorefrontOrder({
        id: orderId,
        customerName: name.trim(),
        email: email.trim(),
        phone: `+91 ${cleanDigits.slice(-10)}`,
        address: address.trim(),
        city: city.trim(),
        state: stateName.trim(),
        pincode: pincode.trim(),
        items: cart.map((item) => ({
          productId: item.product.id,
          name: item.product.name,
          image: item.product.primaryImage,
          size: item.size,
          quantity: item.quantity,
          price: item.product.price,
        })),
        subtotal,
        discount,
        shippingFee,
        promoCode: appliedPromo ?? undefined,
        total: grandTotal,
        status: "PENDING",
        createdAt: new Date().toISOString().replace("T", " ").slice(0, 16),
        paymentMethod,
      });

      saveCustomerSession(cleanDigits.slice(-10));
      clearCart();
      router.push(`/orders/${orderId}`);
    }, 700);
  };

  if (cart.length === 0) {
    return (
      <div className="pt-36 pb-28 max-w-2xl mx-auto px-4 text-center">
        <p className="text-[10px] tracking-[0.24em] uppercase text-[var(--accent-gold)] mb-3">
          CHECKOUT
        </p>
        <h1 className="font-display text-4xl tracking-[0.1em] uppercase mb-4">
          YOUR BAG IS EMPTY
        </h1>
        <p className="text-xs text-[var(--text-muted)] mb-8">
          Add a silhouette to your bag before proceeding to checkout.
        </p>
        <Link href="/collections/shop-all" className="btn btn--solid">
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 lg:pt-36 pb-24 max-w-[1440px] mx-auto px-4 lg:px-10">
      <div className="mb-8 flex items-center justify-between border-b border-[var(--border)] pb-6">
        <div>
          <Link
            href="/collections/shop-all"
            className="inline-flex items-center gap-2 text-[10px] tracking-[0.18em] uppercase text-[var(--text-muted)] hover:text-[var(--text)] mb-3"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Continue Shopping</span>
          </Link>
          <h1 className="font-display text-3xl sm:text-5xl tracking-[0.1em] uppercase">
            SECURE CHECKOUT
          </h1>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-[10px] tracking-[0.16em] uppercase text-[var(--text-muted)]">
          <Lock className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
          <span>256-BIT ENCRYPTED</span>
        </div>
      </div>

      <form
        onSubmit={handlePlaceOrder}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14"
      >
        {/* Left: Shipping & Payment */}
        <div className="lg:col-span-7 space-y-10">
          {/* 1. Contact Information */}
          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-[var(--accent-gold)] font-semibold mb-5">
              01 / CONTACT INFORMATION
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Mehta"
                  className="w-full px-4 py-3 border border-[var(--border)] bg-[var(--bg-elevated)] text-xs focus:outline-none focus:border-[#111111]"
                />
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="aarav@example.com"
                  className="w-full px-4 py-3 border border-[var(--border)] bg-[var(--bg-elevated)] text-xs focus:outline-none focus:border-[#111111]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)] mb-1.5">
                  Mobile Number *
                </label>
                <div className="flex items-center border border-[var(--border)] bg-[var(--bg-elevated)] focus-within:border-[#111111]">
                  <span className="px-4 py-3 text-xs tracking-[0.1em] text-[var(--accent-gold)] border-r border-[var(--border)]">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98XXXXXXXX"
                    className="w-full px-4 py-3 bg-transparent text-xs focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 2. Delivery Address */}
          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-[var(--accent-gold)] font-semibold mb-5">
              02 / SHIPPING ADDRESS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)] mb-1.5">
                  Street Address, Flat / Building *
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="402, Pali Hill Residences, Bandra West"
                  className="w-full px-4 py-3 border border-[var(--border)] bg-[var(--bg-elevated)] text-xs focus:outline-none focus:border-[#111111]"
                />
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)] mb-1.5">
                  City *
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Mumbai"
                  className="w-full px-4 py-3 border border-[var(--border)] bg-[var(--bg-elevated)] text-xs focus:outline-none focus:border-[#111111]"
                />
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)] mb-1.5">
                  State *
                </label>
                <input
                  type="text"
                  required
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  placeholder="Maharashtra"
                  className="w-full px-4 py-3 border border-[var(--border)] bg-[var(--bg-elevated)] text-xs focus:outline-none focus:border-[#111111]"
                />
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)] mb-1.5">
                  PIN Code *
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="400050"
                  className="w-full px-4 py-3 border border-[var(--border)] bg-[var(--bg-elevated)] text-xs focus:outline-none focus:border-[#111111]"
                />
              </div>
            </div>
          </section>

          {/* 3. Payment Method (Gateway Ready) */}
          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-[var(--accent-gold)] font-semibold mb-5">
              03 / PAYMENT METHOD
            </h2>
            <div className="space-y-3">
              {[
                {
                  id: "UPI" as PaymentMethod,
                  title: "UPI / QR Instant Pay",
                  subtitle:
                    "GPay, PhonePe, Paytm (Gateway integration ready — order confirms immediately)",
                  icon: <Smartphone className="w-4 h-4" />,
                },
                {
                  id: "CARD" as PaymentMethod,
                  title: "Credit / Debit Card / NetBanking",
                  subtitle:
                    "Visa, Mastercard, RuPay (Gateway integration ready — order confirms immediately)",
                  icon: <CreditCard className="w-4 h-4" />,
                },
                {
                  id: "COD" as PaymentMethod,
                  title: "Cash on Delivery (COD)",
                  subtitle: "Pay via cash or UPI at your doorstep on delivery",
                  icon: <Truck className="w-4 h-4" />,
                },
              ].map((opt) => {
                const active = paymentMethod === opt.id;
                return (
                  <label
                    key={opt.id}
                    className={`flex items-start gap-4 p-4 border cursor-pointer transition-colors ${
                      active
                        ? "border-[#111111] bg-[var(--bg-elevated)]"
                        : "border-[var(--border)] hover:border-[#111111]/40"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={active}
                      onChange={() => setPaymentMethod(opt.id)}
                      className="mt-1 accent-[#111111]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase">
                        {opt.icon}
                        <span>{opt.title}</span>
                      </div>
                      <p className="text-[11px] text-[var(--text-muted)] mt-1">
                        {opt.subtitle}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>

          {formError && (
            <p className="text-xs text-red-600 tracking-[0.06em]">{formError}</p>
          )}
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5">
          <div className="border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8 sticky top-28 space-y-6">
            <h2 className="font-display text-2xl tracking-[0.12em] uppercase border-b border-[var(--border)] pb-4">
              Order Summary ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h2>

            <ul className="divide-y divide-[var(--border)] max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
                <li
                  key={`${item.product.id}-${item.size}`}
                  className="py-3.5 first:pt-0 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="relative w-14 h-14 bg-[#FFFFFF] border border-[var(--border)] shrink-0">
                      <Image
                        src={item.product.primaryImage}
                        alt={item.product.name}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium tracking-[0.1em] uppercase truncate">
                        {item.product.name}
                      </p>
                      <p className="text-[10px] tracking-[0.12em] uppercase text-[var(--text-muted)]">
                        {item.size} × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-medium shrink-0">
                    {formatINR(item.product.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            {/* Promo Code */}
            <div className="pt-4 border-t border-[var(--border)]">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder={`PROMO CODE (TRY ${settings.promoCode})`}
                  className="flex-1 px-3.5 py-2.5 bg-[#FFFFFF] border border-[var(--border)] text-xs uppercase tracking-[0.12em] focus:outline-none focus:border-[#111111]"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-5 bg-[#111111] text-[#FFFFFF] text-[10px] tracking-[0.16em] uppercase cursor-pointer hover:bg-[#333333]"
                >
                  Apply
                </button>
              </div>
              {appliedPromo && (
                <p className="mt-2 text-[11px] text-[#1B261E] flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5" />
                  <span>
                    {appliedPromo} applied ({settings.promoDiscountPercent}% off)
                  </span>
                </p>
              )}
              {promoError && (
                <p className="mt-2 text-[11px] text-red-600">{promoError}</p>
              )}
            </div>

            {/* Totals */}
            <div className="pt-4 border-t border-[var(--border)] space-y-2.5 text-xs">
              <div className="flex justify-between text-[var(--text-muted)]">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#1B261E] font-medium">
                  <span>Promo ({appliedPromo})</span>
                  <span>−{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[var(--text-muted)]">
                <span>Express Shipping</span>
                <span>
                  {shippingFee === 0 ? "FREE" : formatINR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-[var(--accent-gold)]">
                <span>Cedar Shoe Care Kit</span>
                <span>FREE</span>
              </div>
              <div className="pt-3 border-t border-[var(--border)] flex justify-between text-base font-semibold">
                <span>Total</span>
                <span>{formatINR(grandTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn btn--solid w-full"
            >
              {submitting ? "Placing Order..." : `Place Order · ${formatINR(grandTotal)}`}
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)]">
              <ShieldCheck className="w-4 h-4 text-[var(--accent-gold)]" />
              <span>14-Day Free Size Exchange Guaranteed</span>
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
}

