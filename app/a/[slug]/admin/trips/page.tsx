import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatDate, money } from "@/lib/utils";

export default async function AdminTripsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const agency = await prisma.agency.findUnique({
    where: { slug },
    include: { trips: { include: { seats: true, bookings: true }, orderBy: { departsAt: "asc" } } },
  });
  if (!agency) notFound();

  return (
    <main>
      <div className="flex items-center justify-between">
        <h1 className="agency-display text-4xl">Trips</h1>
        <Link
          href={`/a/${slug}/admin/trips/new`}
          className="rounded-full px-4 py-2 text-sm"
          style={{ background: "var(--accent)", color: "var(--accent-ink)" }}
        >
          New departure
        </Link>
      </div>
      <ul className="mt-8 space-y-3">
        {agency.trips.map((trip) => {
          const open = trip.seats.filter((seat) => seat.status === "available").length;
          return (
            <li key={trip.id}>
              <Link
                href={`/a/${slug}/admin/trips/${trip.id}`}
                className="block rounded-2xl border p-4"
                style={{ borderColor: "var(--line)", background: "var(--card)" }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="agency-display text-2xl">{trip.title}</p>
                    <p className="text-sm" style={{ color: "var(--muted)" }}>
                      {trip.origin} → {trip.destination} · {formatDate(trip.departsAt)}
                    </p>
                  </div>
                  <p className="text-sm">
                    {money(trip.priceCents)} · {open} open · {trip.bookings.length} bookings
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
