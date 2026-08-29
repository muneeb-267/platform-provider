import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getPlan } from "@/lib/plans";
import { money, titleCaseStatus } from "@/lib/utils";
import { setAgencyStatusAction } from "@/lib/actions";

export default async function PlatformHomePage() {
  const agencies = await prisma.agency.findMany({
    include: { _count: { select: { bookings: true, trips: true, users: true } } },
    orderBy: { createdAt: "desc" },
  });
  const bookings = await prisma.booking.findMany({
    where: { status: { not: "cancelled" } },
  });
  const mrr = agencies
    .filter((agency) => agency.subscriptionStatus === "active" || agency.subscriptionStatus === "trial")
    .reduce((sum, agency) => sum + getPlan(agency.planId).priceCents, 0);

  return (
    <main>
      <h1 className="font-display text-5xl">Parent desk</h1>
      <p className="mt-3 max-w-2xl text-ink/70">
        This is the site you and your partner hold. Agencies below are tenants on the same backend.
      </p>
      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <Stat label="Agencies" value={String(agencies.length)} />
        <Stat label="Monthly subscription book" value={money(mrr)} />
        <Stat label="Traveler bookings" value={String(bookings.length)} />
      </section>
      <section className="mt-12">
        <h2 className="font-display text-3xl">Tenants</h2>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="text-ink/50">
              <tr>
                <th className="py-2">Agency</th>
                <th>Theme</th>
                <th>Plan</th>
                <th>Status</th>
                <th>Trips</th>
                <th>Bookings</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {agencies.map((agency) => (
                <tr key={agency.id} className="border-t border-ink/10">
                  <td className="py-3">
                    <Link href={`/a/${agency.slug}`} className="underline">
                      {agency.name}
                    </Link>
                    <div className="text-ink/50">/{agency.slug}</div>
                  </td>
                  <td className="capitalize">{agency.theme}</td>
                  <td>{getPlan(agency.planId).name}</td>
                  <td>{titleCaseStatus(agency.subscriptionStatus)}</td>
                  <td>{agency._count.trips}</td>
                  <td>{agency._count.bookings}</td>
                  <td className="space-x-2 text-right">
                    <Link href={`/a/${agency.slug}/admin`} className="underline">
                      Desk
                    </Link>
                    <form
                      action={setAgencyStatusAction.bind(
                        null,
                        agency.id,
                        agency.subscriptionStatus === "active" ? "canceled" : "active",
                      )}
                      className="inline"
                    >
                      <button className="underline">
                        {agency.subscriptionStatus === "active" ? "Suspend" : "Activate"}
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl border border-ink/10 bg-white p-5">
      <p className="text-xs uppercase tracking-wider text-ink/50">{label}</p>
      <p className="mt-2 font-display text-3xl">{value}</p>
    </div>
  );
}
