"use client";

import { X } from "lucide-react";
import { useTenant } from "@/components/tenant/tenant-context";
import { useBooking } from "./booking-context";
import { BookingRouter } from "./booking-router";

/** Aggregator modal — routes to Booksy / Square / theCut instead of a proprietary calendar. */
export function BookingModal() {
  const { shop } = useTenant();
  const { open, closeBooking } = useBooking();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label="Close booking"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={closeBooking}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-router-title"
        className="relative z-10 flex max-h-[92svh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-charcoal shadow-2xl sm:rounded-3xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-brass">
              Book at {shop.shortName}
            </p>
            <h2 id="booking-router-title" className="mt-1 font-display text-2xl text-offwhite">
              Keep your booking app
            </h2>
          </div>
          <button
            type="button"
            onClick={closeBooking}
            className="rounded-full border border-white/15 p-2 text-offwhite/70 transition hover:border-brass hover:text-brass"
            aria-label="Close"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="overflow-y-auto px-5 py-5">
          <BookingRouter />
        </div>
      </div>
    </div>
  );
}