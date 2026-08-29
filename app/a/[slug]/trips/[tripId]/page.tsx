import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatDate, money } from "@/lib/utils";

export default async function TripPage({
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
  const open = trip.seats.filter((seat) => seat.status === "available").length;

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <p className="text-xs uppercase tracking-[0.2em]" style={{ color: "var(--muted)" }}>
        {trip.origin} → {trip.destination}
      </p>
      <h1 className="agency-display mt-3 text-5xl">{trip.title}</h1>
      <p className="mt-4 text-lg" style={{ color: "var(--muted)" }}>
        {trip.summary}
      </p>
      <dl className="mt-8 grid gap-4 md:grid-cols-3">
        <div>
          <dt className="text-xs uppercase tracking-wider" style={{ color: "var(--muted)" }}>
            Departs
          </dt>
          <dd>{formatDate(trip.departsAt)}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wider" style={{ color: "var(--muted)" }}>
            Seat
          </dt>
          <dd>{money(trip.priceCents, trip.currency)}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wider" style={{ color: "var(--muted)" }}>
            Open
          </dt>
          <dd>
            {open} / {trip.seats.length}
          </dd>
        </div>
      </dl>
      <Link
        href={`/a/${slug}/book/${trip.id}`}
        className="mt-10 inline-block rounded-full px-6 py-3 text-sm font-semibold"
        style={{ background: "var(--accent)", color: "var(--accent-ink)" }}
      >
        Choose seats
      </Link>
    </main>
  );
}
