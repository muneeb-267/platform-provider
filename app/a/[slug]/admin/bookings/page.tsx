import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { cancelBookingAction, markBookingPaidAction } from "@/lib/actions";
import { formatDateTime, money } from "@/lib/utils";

export default async function AdminBookingsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const agency = await prisma.agency.findUnique({
    where: { slug },
    include: {
      bookings: { include: { trip: true, seats: true }, orderBy: { createdAt: "desc" } },
    },
  });
  if (!agency) notFound();

  return (
    <main>
      <h1 className="agency-display text-4xl">Bookings</h1>
      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr style={{ color: "var(--muted)" }}>
              <th className="py-2">Ref</th>
              <th>Guest</th>
              <th>Trip</th>
              <th>Seats</th>
              <th>Amount</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {agency.bookings.map((booking) => (
              <tr key={booking.id} className="border-t" style={{ borderColor: "var(--line)" }}>
                <td className="py-3">{booking.reference}</td>
                <td>
                  {booking.guestName}
                  <div style={{ color: "var(--muted)" }}>{booking.guestEmail}</div>
                </td>
                <td>
                  {booking.trip.title}
                  <div style={{ color: "var(--muted)" }}>{formatDateTime(booking.createdAt)}</div>
                </td>
                <td>{booking.seats.map((seat) => seat.label).join(", ")}</td>
                <td>{money(booking.amountCents)}</td>
                <td className="capitalize">{booking.status}</td>
                <td className="space-x-2 text-right">
                  {booking.status !== "paid" && booking.status !== "cancelled" ? (
                    <form action={markBookingPaidAction.bind(null, slug, booking.id)} className="inline">
                      <button className="underline">Mark paid</button>
                    </form>
                  ) : null}
                  {booking.status !== "cancelled" ? (
                    <form action={cancelBookingAction.bind(null, slug, booking.id)} className="inline">
                      <button className="underline">Cancel</button>
                    </form>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
