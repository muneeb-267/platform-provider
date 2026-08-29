import Link from "next/link";
import type { Trip } from "@prisma/client";
import { formatDate, money } from "@/lib/utils";

/**
 * Shared booking chrome. Every theme uses the same facts, CTA language,
 * and seat-first flow so returning customers are never re-taught the desk.
 */
export function TripFacts({
  trip,
  openSeats,
  totalSeats,
}: {
  trip: Trip;
  openSeats: number;
  totalSeats: number;
}) {
  return (
    <dl className="booking-facts mt-8 grid gap-4 md:grid-cols-3">
      <div>
        <dt>Departs</dt>
        <dd>{formatDate(trip.departsAt)}</dd>
      </div>
      <div>
        <dt>Seat</dt>
        <dd>{money(trip.priceCents, trip.currency)}</dd>
      </div>
      <div>
        <dt>Open</dt>
        <dd>
          {openSeats} / {totalSeats}
        </dd>
      </div>
    </dl>
  );
}

export function ChooseSeatsLink({ slug, tripId }: { slug: string; tripId: string }) {
  return (
    <Link href={`/a/${slug}/book/${tripId}`} className="theme-cta mt-10 inline-block">
      Choose seats
    </Link>
  );
}

export function BookingHeading({
  kicker,
  title,
}: {
  kicker: string;
  title: string;
}) {
  return (
    <>
      <p className="booking-kicker">{kicker}</p>
      <h1 className="agency-display mt-3 text-5xl">{title}</h1>
    </>
  );
}
