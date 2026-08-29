import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { TripCard } from "@/components/agency-chrome";
import { normalizeThemeId } from "@/lib/themes";

const titles: Record<string, string> = {
  luxe: "The board",
  volt: "Live departures",
  hearth: "Family trips",
  apex: "Available routes",
};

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
  const theme = normalizeThemeId(agency.theme);
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="agency-display text-5xl">{titles[theme]}</h1>
      <div className={`mt-8 grid gap-5 ${theme === "luxe" ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        {agency.trips.map((trip, index) => (
          <TripCard key={trip.id} agency={agency} trip={trip} index={index} />
        ))}
      </div>
    </main>
  );
}
