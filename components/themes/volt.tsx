import Link from "next/link";
import type { Agency, Trip } from "@prisma/client";
import { DestinationField } from "@/components/destination-field";
import { formatDate, money } from "@/lib/utils";

export function VoltHeader({
  agency,
  adminHref,
}: {
  agency: Agency;
  adminHref?: string | null;
}) {
  return (
    <header className="volt-header">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href={`/a/${agency.slug}`} className="agency-display text-2xl uppercase tracking-tight">
          {agency.name}
        </Link>
        <nav className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.18em]">
          <Link href={`/a/${agency.slug}/trips`}>Departures</Link>
          {adminHref ? (
            <Link href={adminHref} className="volt-btn px-3 py-2">
              Ops
            </Link>
          ) : null}
        </nav>
      </div>
    </header>
  );
}

export function VoltFooter({ agency }: { agency: Agency }) {
  return (
    <footer className="volt-footer mt-0 px-6 py-10 text-xs font-bold uppercase tracking-[0.16em]">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 md:flex-row md:justify-between">
        <p>{agency.name} // {agency.city}</p>
        <p>Powered by Tourstack · {agency.phone}</p>
      </div>
    </footer>
  );
}

export function VoltCard({
  agency,
  trip,
  index = 0,
}: {
  agency: Agency;
  trip: Trip;
  index?: number;
}) {
  const limited = index === 0;
  return (
    <Link href={`/a/${agency.slug}/trips/${trip.id}`} className="volt-card relative block">
      {limited ? <span className="volt-badge">Limited seats</span> : <span className="volt-badge volt-badge-alt">Best seller</span>}
      <DestinationField destination={trip.destination} className="h-52" />
      <div className="p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
          {trip.origin} → {trip.destination}
        </p>
        <h3 className="agency-display mt-2 text-3xl uppercase leading-none">{trip.title}</h3>
        <p className="mt-3 text-sm" style={{ color: "var(--muted)" }}>
          {trip.summary}
        </p>
        <div className="mt-4 flex items-center justify-between text-sm font-bold uppercase">
          <span>{formatDate(trip.departsAt)}</span>
          <span>{money(trip.priceCents, trip.currency)}</span>
        </div>
      </div>
    </Link>
  );
}

export function VoltHome({ agency, trips }: { agency: Agency; trips: Trip[] }) {
  return (
    <main className="volt-home">
      <section className="volt-hero relative overflow-hidden px-6 py-20 md:py-28">
        <div className="volt-layer volt-layer-a" />
        <div className="volt-layer volt-layer-b" />
        <div className="relative mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.28em]" style={{ color: "var(--accent)" }}>
            Expedition board
          </p>
          <h1 className="agency-display mt-4 max-w-4xl text-6xl uppercase leading-[0.88] md:text-8xl">
            {agency.tagline || "Go harder. Leave tonight."}
          </h1>
          <p className="mt-6 max-w-lg text-lg" style={{ color: "var(--muted)" }}>
            Same seat map as every other Tourstack desk. Faster pulse. Pick a run and hold your row.
          </p>
          <Link href={`/a/${agency.slug}/trips`} className="volt-btn mt-8 inline-block px-6 py-3 text-sm font-bold uppercase">
            Book a seat now
          </Link>
        </div>
      </section>
      <section className="volt-band px-6 py-16">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          {trips.map((trip, index) => (
            <div key={trip.id} className={index % 2 ? "md:mt-10" : ""}>
              <VoltCard agency={agency} trip={trip} index={index} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
