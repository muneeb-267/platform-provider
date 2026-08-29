import Link from "next/link";
import type { Agency, Trip } from "@prisma/client";
import { formatDate, money } from "@/lib/utils";

export function AgencyHeader({
  agency,
  adminHref,
}: {
  agency: Agency;
  adminHref?: string | null;
}) {
  if (agency.theme === "nomad") {
    return (
      <header className="border-b" style={{ borderColor: "var(--line)", background: "#0e0d0b" }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href={`/a/${agency.slug}`} className="agency-display text-xl uppercase tracking-[0.18em]">
            {agency.name}
          </Link>
          <nav className="flex gap-5 text-sm" style={{ color: "var(--muted)" }}>
            <Link href={`/a/${agency.slug}/trips`}>Departures</Link>
            {adminHref ? <Link href={adminHref}>Desk</Link> : null}
          </nav>
        </div>
      </header>
    );
  }

  if (agency.theme === "harbor") {
    return (
      <header>
        <div className="px-6 py-2 text-center text-[11px] uppercase tracking-[0.28em] text-[#f3ead4]" style={{ background: "var(--hero)" }}>
          {agency.city}
          {agency.country ? ` · ${agency.country}` : ""} · Established desk
        </div>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href={`/a/${agency.slug}`} className="agency-display text-3xl">
            {agency.name}
          </Link>
          <nav className="flex gap-6 text-sm uppercase tracking-wider">
            <Link href={`/a/${agency.slug}/trips`}>Journeys</Link>
            {adminHref ? <Link href={adminHref}>Office</Link> : null}
          </nav>
        </div>
        <div className="h-px" style={{ background: "var(--accent)" }} />
      </header>
    );
  }

  return (
    <header className="mx-auto flex max-w-5xl items-end justify-between px-6 py-8">
      <div>
        <Link href={`/a/${agency.slug}`} className="agency-display text-3xl">
          {agency.name}
        </Link>
        <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
          {agency.tagline}
        </p>
      </div>
      <nav className="flex gap-5 text-sm">
        <Link href={`/a/${agency.slug}/trips`}>Departures</Link>
        {adminHref ? <Link href={adminHref}>Admin</Link> : null}
      </nav>
    </header>
  );
}

export function AgencyFooter({ agency }: { agency: Agency }) {
  return (
    <footer className="mt-16 border-t px-6 py-8 text-sm" style={{ borderColor: "var(--line)", color: "var(--muted)" }}>
      <div className="mx-auto flex max-w-6xl flex-col gap-2 md:flex-row md:justify-between">
        <p>
          {agency.name}
          {agency.phone ? ` · ${agency.phone}` : ""}
        </p>
        <p>
          Site by{" "}
          <Link href="/" className="underline">
            Tourstack
          </Link>
        </p>
      </div>
    </footer>
  );
}

export function TripCard({ agency, trip }: { agency: Agency; trip: Trip }) {
  return (
    <Link
      href={`/a/${agency.slug}/trips/${trip.id}`}
      className="block rounded-2xl border p-5 transition hover:-translate-y-0.5"
      style={{ borderColor: "var(--line)", background: "var(--card)" }}
    >
      <p className="text-xs uppercase tracking-[0.18em]" style={{ color: "var(--muted)" }}>
        {trip.origin} → {trip.destination}
      </p>
      <h3 className="agency-display mt-2 text-2xl">{trip.title}</h3>
      <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
        {trip.summary}
      </p>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span>{formatDate(trip.departsAt)}</span>
        <span className="font-semibold">{money(trip.priceCents, trip.currency)}</span>
      </div>
    </Link>
  );
}

export function AgencyHome({ agency, trips }: { agency: Agency; trips: Trip[] }) {
  if (agency.theme === "nomad") {
    return (
      <main>
        <section className="px-6 py-20" style={{ background: "var(--hero)" }}>
          <div className="mx-auto max-w-5xl">
            <p className="text-xs uppercase tracking-[0.35em]" style={{ color: "var(--accent)" }}>
              Night departures
            </p>
            <h1 className="agency-display mt-4 max-w-3xl text-5xl uppercase leading-none md:text-7xl">
              {agency.tagline || "Go farther tonight."}
            </h1>
            <p className="mt-6 max-w-xl text-lg" style={{ color: "var(--muted)" }}>
              {agency.name} runs a live seat map on every coach. Pick a departure and hold your row.
            </p>
          </div>
        </section>
        <section className="mx-auto grid max-w-6xl gap-4 px-6 py-12 md:grid-cols-2">
          {trips.map((trip) => (
            <TripCard key={trip.id} agency={agency} trip={trip} />
          ))}
        </section>
      </main>
    );
  }

  if (agency.theme === "harbor") {
    return (
      <main>
        <section className="px-6 py-16 text-[#f6efde]" style={{ background: "var(--hero)" }}>
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-[#b08d3e]">Travel office</p>
            <h1 className="agency-display mt-4 text-5xl md:text-6xl">{agency.name}</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-[#d9d0bc]">{agency.tagline}</p>
          </div>
        </section>
        <section className="mx-auto max-w-5xl px-6 py-14">
          <h2 className="agency-display text-center text-4xl">Current journeys</h2>
          <div className="mt-10 grid gap-5">
            {trips.map((trip) => (
              <TripCard key={trip.id} agency={agency} trip={trip} />
            ))}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-6 pb-16">
      <section className="rounded-[2rem] px-8 py-16 md:px-14" style={{ background: "var(--hero)" }}>
        <p className="text-sm uppercase tracking-[0.22em]" style={{ color: "var(--accent)" }}>
          {agency.city}
        </p>
        <h1 className="agency-display mt-4 max-w-3xl text-5xl leading-tight md:text-6xl">
          {agency.tagline || "Itineraries, written slowly."}
        </h1>
        <p className="mt-6 max-w-xl text-lg" style={{ color: "var(--muted)" }}>
          Browse the board, choose a seat, and the desk will see the booking the same minute you confirm.
        </p>
      </section>
      <section className="mt-12 grid gap-5 md:grid-cols-2">
        {trips.map((trip) => (
          <TripCard key={trip.id} agency={agency} trip={trip} />
        ))}
      </section>
    </main>
  );
}
