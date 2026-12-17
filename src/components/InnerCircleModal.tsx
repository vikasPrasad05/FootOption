"use client";

import React, { useState } from "react";
import { Check, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { recordInnerCircleMember } from "@/data/adminStore";

export function InnerCircleModal() {
  const { isInnerCircleOpen, closeInnerCircle } = useStore();
  const [phone, setPhone] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  if (!isInnerCircleOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    if (!agreed) {
      setError("Please confirm age and Terms & Conditions.");
      return;
    }
    setError("");
    recordInnerCircleMember(digits);
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setError("");
    closeInnerCircle();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        onClick={handleClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="inner-circle-title"
        className="relative w-full max-w-md bg-[var(--bg-elevated)] border border-[var(--border)] p-8 sm:p-10 shadow-2xl"
      >
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-5 right-5 text-[var(--text-muted)] hover:text-[var(--text)]"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6">
            <div className="w-12 h-12 mx-auto mb-5 border border-[var(--accent-gold)] flex items-center justify-center text-[var(--accent-gold)]">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="font-display text-2xl tracking-[0.12em] uppercase mb-3">
              WELCOME TO THE INNER CIRCLE
            </h3>
            <p className="text-xs text-[var(--text-muted)] tracking-[0.06em] leading-relaxed mb-6">
              Private early access to limited drops and vault releases will be
              dispatched to +91 {phone}.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="btn btn--solid w-full"
            >
              Return to Store
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--accent-gold)] mb-2">
              HOUSE OF FOOTOPTION
            </p>
            <h2
              id="inner-circle-title"
              className="font-display text-2xl sm:text-3xl tracking-[0.1em] uppercase mb-3"
            >
              THE INNER CIRCLE
            </h2>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed mb-6">
              Private access to numbered footwear drops, bespoke editions, and
              members-only vault releases.
            </p>

            <label className="block text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)] mb-2">
              Mobile Number
            </label>
            <div className="flex items-center border border-[var(--border)] bg-[var(--bg)] mb-5 focus-within:border-[var(--accent-gold)]">
              <span className="px-3.5 py-3 text-xs tracking-[0.1em] text-[var(--accent-gold)] border-r border-[var(--border)]">
                +91
              </span>
              <input
                type="tel"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="98XXXXXXXX"
                className="w-full bg-transparent px-3.5 py-3 text-xs tracking-[0.12em] text-[var(--text)] placeholder:text-[var(--text-muted)]/50 focus:outline-none"
              />
            </div>

            <label className="flex items-start gap-3 cursor-pointer mb-6">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 accent-[var(--accent-gold)]"
              />
              <span className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                I confirm that I am 18 years of age or older and agree to the
                Terms &amp; Conditions.
              </span>
            </label>

            {error && (
              <p className="text-[11px] text-red-400 mb-4 tracking-[0.06em]">
                {error}
              </p>
            )}

            <button type="submit" className="btn btn--solid w-full">
              Join The Inner Circle
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

