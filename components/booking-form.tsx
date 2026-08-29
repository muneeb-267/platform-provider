"use client";

import { useActionState } from "react";
import { createBookingAction } from "@/lib/actions";
import { SeatMap, type PublicSeat } from "./seat-map";

export function BookingForm({
  slug,
  tripId,
  seats,
  priceCents,
  currency,
}: {
  slug: string;
  tripId: string;
  seats: PublicSeat[];
  priceCents: number;
  currency: string;
}) {
  const [state, action, pending] = useActionState(createBookingAction, null);

  return (
    <form action={action} className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <input type="hidden" name="tripId" value={tripId} />
      <input type="hidden" name="slug" value={slug} />
      <SeatMap seats={seats} priceCents={priceCents} currency={currency} />
      <div className="space-y-4">
        <label className="block text-sm">
          Full name
          <input
            name="guestName"
            required
            className="mt-1 w-full rounded-lg border px-3 py-2"
            style={{ borderColor: "var(--line)", background: "var(--card)" }}
          />
        </label>
        <label className="block text-sm">
          Email
          <input
            name="guestEmail"
            type="email"
            required
            className="mt-1 w-full rounded-lg border px-3 py-2"
            style={{ borderColor: "var(--line)", background: "var(--card)" }}
          />
        </label>
        <label className="block text-sm">
          Phone
          <input
            name="guestPhone"
            required
            className="mt-1 w-full rounded-lg border px-3 py-2"
            style={{ borderColor: "var(--line)", background: "var(--card)" }}
          />
        </label>
        <label className="block text-sm">
          Notes for the desk
          <textarea
            name="notes"
            rows={3}
            className="mt-1 w-full rounded-lg border px-3 py-2"
            style={{ borderColor: "var(--line)", background: "var(--card)" }}
          />
        </label>
        {state?.error ? (
          <p className="text-sm" style={{ color: "#b42318" }}>
            {state.error}
          </p>
        ) : null}
        <button
          disabled={pending}
          className="w-full rounded-full px-5 py-3 text-sm font-semibold disabled:opacity-60"
          style={{ background: "var(--accent)", color: "var(--accent-ink)" }}
        >
          {pending ? "Holding seats…" : "Confirm booking"}
        </button>
      </div>
    </form>
  );
}
