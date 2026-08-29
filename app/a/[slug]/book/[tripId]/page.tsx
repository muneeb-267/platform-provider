import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { BookingForm } from "@/components/booking-form";
import { BookingHeading } from "@/components/booking-shell";
import { formatDate, money } from "@/lib/utils";

export default async function BookPage({
  params,
}: {
  params: Promise<{ slug: string; tripId: string }>;
}) {
  const { slug, tripId } = await params;
  const trip = await prisma.trip.findUnique({
    where: { id: tripId },
    include: { agency: true, seats: true },
  });
  if (!trip || trip.agency.slug !== slug) notFound();

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <BookingHeading
        kicker={`${trip.title} · ${formatDate(trip.departsAt)} · ${money(trip.priceCents, trip.currency)} / seat`}
        title="Hold a seat"
      />
      <p className="mt-3 max-w-2xl text-sm" style={{ color: "var(--muted)" }}>
        Same map on every template: 2–2 coach, click to select, then name, email, and phone.
      </p>
      <div className="mt-10">
        <BookingForm
          slug={slug}
          tripId={trip.id}
          priceCents={trip.priceCents}
          currency={trip.currency}
          seats={trip.seats.map((seat) => ({
            id: seat.id,
            label: seat.label,
            row: seat.row,
            col: seat.col,
            status: seat.status,
          }))}
        />
      </div>
    </main>
  );
}
