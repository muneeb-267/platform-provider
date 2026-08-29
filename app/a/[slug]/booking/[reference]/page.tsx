import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatDate, money } from "@/lib/utils";

export default async function BookingConfirmationPage({
  params,
}: {
  params: Promise<{ slug: string; reference: string }>;
}) {
  const { slug, reference } = await params;
  const booking = await prisma.booking.findUnique({
    where: { reference },
    include: { trip: true, agency: true, seats: true },
  });
  if (!booking || booking.agency.slug !== slug) notFound();

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <p className="text-xs uppercase tracking-[0.2em]" style={{ color: "var(--muted)" }}>
        Booking confirmed
      </p>
      <h1 className="agency-display mt-3 text-5xl">{booking.reference}</h1>
      <p className="mt-4 text-lg">
        {booking.guestName}, you are on {booking.trip.title} departing {formatDate(booking.trip.departsAt)}.
      </p>
      <dl className="mt-8 space-y-3 text-sm">
        <div className="flex justify-between border-b py-2" style={{ borderColor: "var(--line)" }}>
          <dt>Seats</dt>
          <dd>{booking.seats.map((seat) => seat.label).join(", ")}</dd>
        </div>
        <div className="flex justify-between border-b py-2" style={{ borderColor: "var(--line)" }}>
          <dt>Amount</dt>
          <dd>{money(booking.amountCents, booking.currency)}</dd>
        </div>
        <div className="flex justify-between py-2">
          <dt>Status</dt>
          <dd className="capitalize">{booking.status}</dd>
        </div>
      </dl>
      <p className="mt-8 text-sm" style={{ color: "var(--muted)" }}>
        The {booking.agency.name} desk can see this booking and mark it paid from their finance ledger.
      </p>
    </main>
  );
}
