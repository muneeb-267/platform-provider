import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AgencyHome } from "@/components/agency-chrome";

export default async function AgencyHomePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const agency = await prisma.agency.findUnique({
    where: { slug },
    include: {
      trips: {
        where: { published: true },
        orderBy: { departsAt: "asc" },
      },
    },
  });
  if (!agency) notFound();
  return <AgencyHome agency={agency} trips={agency.trips} />;
}
