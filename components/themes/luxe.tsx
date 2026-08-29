import Link from "next/link";
import type { Agency, Trip } from "@prisma/client";
import { DestinationField } from "@/components/destination-field";
import { formatDate, money } from "@/lib/utils";

export function LuxeHeader({
  agency,
  adminHref,
}: {
  agency: Agency;
  adminHref?: string | null;
}) {
  return (
    <header className="luxe-header">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-7">
        <Link href={`/a/${agency.slug}`} className="agency-display text-[1.65rem] font-light tracking-[0.22em]">
          {agency.name}
        </Link>
        <nav className="flex gap-8 text-[11px] uppercase tracking-[0.28em]" style={{ color: "var(--muted)" }}>
          <Link href={`/a/${agency.slug}/trips`}>Journeys</Link>
          {adminHref ? <Link href={adminHref}>Atelier</Link> : null}
        </nav>
      </div>
    </header>
  );
}

export function LuxeFooter({ agency }: { agency: Agency }) {
  return (
    <footer className="mt-24 border-t px-6 py-12 text-[11px] uppercase tracking-[0.22em]" style={{ borderColor: "var(--line)", color: "var(--muted)" }}>
      <div className="mx-auto flex max-w-6xl flex-col gap-3 md:flex-row md:justify-between">
        <p>{agency.name} · {agency.city}</p>
        <p>
          A Tourstack desk · {agency.phone}
        </p>
      </div>
    </footer>
  );
}

export function LuxeCard({ agency, trip }: { agency: Agency; trip: Trip }) {
  return (
    <Link href={`/a/${agency.slug}/trips/${trip.id}`} className="luxe-card group min-w-[280px] flex-1">
      <DestinationField destination={trip.destination} className="luxe-image h-64" />
      <div className="mt-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em]" style={{ color: "var(--muted)" }}>
            {trip.origin} — {trip.destination}
          </p>
          <h3 className="agency-display mt-2 text-3xl font-light">{trip.title}</h3>
        </div>
        <p className="text-sm">{money(trip.priceCents, trip.currency)}</p>
      </div>
    </Link>
  );
}

export function LuxeHome({ agency, trips }: { agency: Agency; trips: Trip[] }) {
  const featured = trips[0];
  return (
    <main>
      <section className="luxe-hero relative overflow-hidden">
        {featured ? (
          <DestinationField destination={featured.destination} className="luxe-parallax absolute inset-0 h-full min-h-[78vh]" />
        ) : null}
        <div className="relative mx-auto flex min-h-[78vh] max-w-6xl items-end px-6 pb-16 pt-28">
          <div className="luxe-reveal max-w-xl bg-[color:color-mix(in_srgb,var(--bg)_86%,transparent)] p-8 md:p-12">
            <p className="text-[11px] uppercase tracking-[0.34em]" style={{ color: "var(--accent)" }}>
              Private departures · {agency.city}
            </p>
            <h1 className="agency-display mt-5 text-5xl font-light leading-[1.05] md:text-7xl">
              {agency.tagline || "Travel, without noise."}
            </h1>
            <p className="mt-6 max-w-md text-sm leading-7" style={{ color: "var(--muted)" }}>
              A quieter board. Seats are held the same way on every Tourstack desk — choose a journey, then a seat.
            </p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 pt-20">
        <div className="flex items-end justify-between">
          <h2 className="agency-display text-4xl font-light">Selected journeys</h2>
          <Link href={`/a/${agency.slug}/trips`} className="text-[11px] uppercase tracking-[0.24em]">
            The full board
          </Link>
        </div>
        <div className="luxe-gallery mt-10 flex gap-8 overflow-x-auto pb-6">
          {trips.map((trip) => (
            <LuxeCard key={trip.id} agency={agency} trip={trip} />
          ))}
        </div>
      </section>
    </main>
  );
}
