import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { TripCard } from "@/components/agency-chrome";

export default async function AgencyTripsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const agency = await prisma.agency.findUnique({
    where: { slug },
    include: { trips: { where: { published: true }, orderBy: { departsAt: "asc" } } },
  });
  if (!agency) notFound();
  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="agency-display text-5xl">Departures</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {agency.trips.map((trip) => (
          <TripCard key={trip.id} agency={agency} trip={trip} />
        ))}
      </div>
    </main>
  );
}
