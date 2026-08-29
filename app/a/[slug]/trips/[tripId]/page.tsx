import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { BookingHeading, ChooseSeatsLink, TripFacts } from "@/components/booking-shell";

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
      <BookingHeading kicker={`${trip.origin} → ${trip.destination}`} title={trip.title} />
      <p className="mt-4 text-lg" style={{ color: "var(--muted)" }}>
        {trip.summary}
      </p>
      <TripFacts trip={trip} openSeats={open} totalSeats={trip.seats.length} />
      <ChooseSeatsLink slug={slug} tripId={trip.id} />
    </main>
  );
}
