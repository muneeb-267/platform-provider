import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatDate, money } from "@/lib/utils";

export default async function AdminHomePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ subscribed?: string }>;
}) {
  const { slug } = await params;
  const { subscribed } = await searchParams;
  const agency = await prisma.agency.findUnique({
    where: { slug },
    include: {
      trips: true,
      bookings: { include: { trip: true }, orderBy: { createdAt: "desc" }, take: 6 },
    },
  });
  if (!agency) notFound();

  const confirmed = agency.bookings.filter((booking) => booking.status !== "cancelled");
  const revenue = confirmed.reduce((sum, booking) => sum + booking.amountCents, 0);
  const paid = agency.bookings
    .filter((booking) => booking.status === "paid")
    .reduce((sum, booking) => sum + booking.amountCents, 0);

  return (
    <main>
      {subscribed === "demo" ? (
        <p className="mb-6 rounded-2xl border px-4 py-3 text-sm" style={{ borderColor: "var(--line)" }}>
          Demo subscription is active. Add Stripe keys when you want live monthly charges.
        </p>
      ) : null}
      <h1 className="agency-display text-5xl">{agency.name} desk</h1>
      <p className="mt-2" style={{ color: "var(--muted)" }}>
        Theme {agency.theme} · {agency.planId} · {agency.subscriptionStatus}
      </p>
      <section className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          ["Live trips", String(agency.trips.length)],
          ["Booked revenue", money(revenue)],
          ["Marked paid", money(paid)],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border p-5" style={{ borderColor: "var(--line)", background: "var(--card)" }}>
            <p className="text-xs uppercase tracking-wider" style={{ color: "var(--muted)" }}>
              {label}
            </p>
            <p className="agency-display mt-2 text-3xl">{value}</p>
          </div>
        ))}
      </section>
      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="agency-display text-3xl">Recent bookings</h2>
          <Link href={`/a/${slug}/admin/bookings`} className="text-sm underline">
            All bookings
          </Link>
        </div>
        <ul className="mt-4 divide-y" style={{ borderColor: "var(--line)" }}>
          {agency.bookings.map((booking) => (
            <li key={booking.id} className="flex items-center justify-between py-3 text-sm">
              <span>
                {booking.reference} · {booking.guestName} · {booking.trip.title}
              </span>
              <span>
                {money(booking.amountCents)} · {booking.status} · {formatDate(booking.createdAt)}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
