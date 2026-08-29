import Link from "next/link";
import type { Agency, Trip } from "@prisma/client";
import { DestinationField } from "@/components/destination-field";
import { formatDate, money } from "@/lib/utils";

export function ApexHeader({
  agency,
  adminHref,
}: {
  agency: Agency;
  adminHref?: string | null;
}) {
  return (
    <header className="apex-header">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href={`/a/${agency.slug}`} className="flex items-center gap-2 text-sm font-semibold tracking-tight">
          <span className="apex-dot" />
          {agency.name}
        </Link>
        <nav className="flex items-center gap-5 text-sm">
          <Link href={`/a/${agency.slug}/trips`}>Routes</Link>
          {adminHref ? (
            <Link href={adminHref} className="apex-btn px-3 py-1.5 text-sm">
              Console
            </Link>
          ) : null}
        </nav>
      </div>
    </header>
  );
}

export function ApexFooter({ agency }: { agency: Agency }) {
  return (
    <footer className="apex-footer mt-10 px-6 py-8 text-xs">
      <div className="mx-auto flex max-w-6xl justify-between">
        <p>
          {agency.name} · live inventory
        </p>
        <p>Tourstack API desk</p>
      </div>
    </footer>
  );
}

export function ApexCard({
  agency,
  trip,
  openRatio = 0.8,
}: {
  agency: Agency;
  trip: Trip;
  openRatio?: number;
}) {
  const percent = Math.round(openRatio * 100);
  return (
    <Link href={`/a/${agency.slug}/trips/${trip.id}`} className="apex-card block p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em]" style={{ color: "var(--muted)" }}>
            {trip.origin} → {trip.destination}
          </p>
          <h3 className="mt-1 text-lg font-semibold tracking-tight">{trip.title}</h3>
        </div>
        <span className="apex-pill">{money(trip.priceCents, trip.currency)}</span>
      </div>
      <DestinationField destination={trip.destination} className="mt-4 h-28" />
      <div className="mt-4">
        <div className="mb-1 flex justify-between text-[11px]" style={{ color: "var(--muted)" }}>
          <span>{formatDate(trip.departsAt)}</span>
          <span>{percent}% seats open</span>
        </div>
        <div className="apex-meter">
          <span style={{ width: `${percent}%` }} />
        </div>
      </div>
    </Link>
  );
}

export function ApexHome({ agency, trips }: { agency: Agency; trips: Trip[] }) {
  return (
    <main className="apex-home">
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
            Live routing
          </p>
          <h1 className="mt-3 text-5xl font-semibold tracking-tight md:text-6xl">
            {agency.tagline || "Book the next hop like an app."}
          </h1>
          <p className="mt-4 max-w-md text-base leading-7" style={{ color: "var(--muted)" }}>
            Filters, seat maps, and confirmations stay identical across Tourstack themes. Apex just makes the desk feel engineered.
          </p>
        </div>
        <div className="apex-glass p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: "var(--muted)" }}>
            Route preview
          </p>
          <svg viewBox="0 0 320 160" className="apex-route mt-4 h-40 w-full">
            <path d="M20 120 C 80 20, 160 150, 300 40" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="20" cy="120" r="5" />
            <circle cx="300" cy="40" r="5" />
          </svg>
          <div className="mt-2 flex justify-between text-sm">
            <span>{agency.city}</span>
            <span>Next departure live</span>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold tracking-tight">Available inventory</h2>
          <Link href={`/a/${agency.slug}/trips`} className="text-sm" style={{ color: "var(--accent)" }}>
            All routes
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {trips.map((trip, index) => (
            <ApexCard key={trip.id} agency={agency} trip={trip} openRatio={0.92 - index * 0.11} />
          ))}
        </div>
      </section>
    </main>
  );
}
