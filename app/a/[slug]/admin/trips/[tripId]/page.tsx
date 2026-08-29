import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatDate, money } from "@/lib/utils";

export default async function AdminTripDetailPage({
  params,
}: {
  params: Promise<{ slug: string; tripId: string }>;
}) {
  const { slug, tripId } = await params;
  const trip = await prisma.trip.findUnique({
    where: { id: tripId },
    include: { agency: true, seats: true, bookings: { include: { seats: true } } },
  });
  if (!trip || trip.agency.slug !== slug) notFound();

  return (
    <main>
      <h1 className="agency-display text-4xl">{trip.title}</h1>
      <p className="mt-2" style={{ color: "var(--muted)" }}>
        {formatDate(trip.departsAt)} · {money(trip.priceCents)} · {trip.vehicle}
      </p>
      <section className="mt-8">
        <h2 className="agency-display text-2xl">Seat board</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {trip.seats
            .slice()
            .sort((a, b) => a.row - b.row || a.col - b.col)
            .map((seat) => (
              <span
                key={seat.id}
                className="seat-btn"
                style={{
                  background: seat.status === "available" ? "color-mix(in srgb, var(--seat) 16%, var(--card))" : "var(--seat-taken)",
                }}
              >
                {seat.label}
              </span>
            ))}
        </div>
      </section>
      <section className="mt-10">
        <h2 className="agency-display text-2xl">Bookings</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {trip.bookings.map((booking) => (
            <li key={booking.id}>
              {booking.reference} · {booking.guestName} · {booking.seats.map((seat) => seat.label).join(", ")} ·{" "}
              {booking.status}
            </li>
          ))}
        </ul>
      </section>
      <Link href={`/a/${slug}/trips/${trip.id}`} className="mt-8 inline-block text-sm underline">
        View public page
      </Link>
    </main>
  );
}
