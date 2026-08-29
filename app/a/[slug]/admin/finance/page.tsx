import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { money } from "@/lib/utils";

export default async function AdminFinancePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const agency = await prisma.agency.findUnique({
    where: { slug },
    include: { bookings: { include: { trip: true } } },
  });
  if (!agency) notFound();

  const open = agency.bookings.filter((booking) => booking.status === "confirmed" || booking.status === "pending");
  const paid = agency.bookings.filter((booking) => booking.status === "paid");
  const cancelled = agency.bookings.filter((booking) => booking.status === "cancelled");
  const booked = [...open, ...paid];

  const sum = (rows: typeof agency.bookings) => rows.reduce((total, booking) => total + booking.amountCents, 0);

  return (
    <main>
      <h1 className="agency-display text-4xl">Finance</h1>
      <p className="mt-2 max-w-2xl" style={{ color: "var(--muted)" }}>
        This ledger is the agency money view: what travelers booked, what the desk has collected, and
        what is still outstanding. Tourstack&apos;s own monthly fee is billed separately on the parent
        platform.
      </p>
      <section className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          ["Gross bookings", money(sum(booked))],
          ["Collected", money(sum(paid))],
          ["Outstanding", money(sum(open))],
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
        <h2 className="agency-display text-2xl">By departure</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {Object.values(
            booked.reduce<Record<string, { title: string; amount: number; count: number }>>((acc, booking) => {
              const current = acc[booking.tripId] ?? { title: booking.trip.title, amount: 0, count: 0 };
              current.amount += booking.amountCents;
              current.count += 1;
              acc[booking.tripId] = current;
              return acc;
            }, {}),
          ).map((row) => (
            <li key={row.title} className="flex justify-between border-b py-2" style={{ borderColor: "var(--line)" }}>
              <span>
                {row.title} · {row.count} bookings
              </span>
              <span>{money(row.amount)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm" style={{ color: "var(--muted)" }}>
          {cancelled.length} cancelled booking{cancelled.length === 1 ? "" : "s"} excluded from totals.
        </p>
      </section>
    </main>
  );
}
