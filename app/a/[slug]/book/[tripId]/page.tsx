import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { BookingForm } from "@/components/booking-form";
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
      <p className="text-xs uppercase tracking-[0.2em]" style={{ color: "var(--muted)" }}>
        {trip.title} · {formatDate(trip.departsAt)} · {money(trip.priceCents, trip.currency)} / seat
      </p>
      <h1 className="agency-display mt-3 text-5xl">Hold a seat</h1>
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
