import Link from "next/link";
import type { Agency, Trip } from "@prisma/client";
import { DestinationField } from "@/components/destination-field";
import { formatDate, money } from "@/lib/utils";

export function HearthHeader({
  agency,
  adminHref,
}: {
  agency: Agency;
  adminHref?: string | null;
}) {
  return (
    <header className="hearth-header">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
        <Link href={`/a/${agency.slug}`} className="flex items-center gap-2">
          <span className="hearth-mark" aria-hidden>
            *
          </span>
          <span className="agency-display text-2xl">{agency.name}</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link href={`/a/${agency.slug}/trips`}>Family trips</Link>
          {adminHref ? (
            <Link href={adminHref} className="hearth-btn px-4 py-2">
              Desk
            </Link>
          ) : null}
        </nav>
      </div>
    </header>
  );
}

export function HearthFooter({ agency }: { agency: Agency }) {
  return (
    <footer className="hearth-footer mt-8 px-6 py-10 text-sm">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <p>
          {agency.name} is happy to help · {agency.phone}
        </p>
        <p>Booking powered by Tourstack</p>
      </div>
    </footer>
  );
}

export function HearthCard({ agency, trip }: { agency: Agency; trip: Trip }) {
  return (
    <Link href={`/a/${agency.slug}/trips/${trip.id}`} className="hearth-card block">
      <DestinationField destination={trip.destination} className="h-44 rounded-[1.6rem]" />
      <div className="p-5">
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          {trip.origin} to {trip.destination}
        </p>
        <h3 className="agency-display mt-1 text-2xl">{trip.title}</h3>
        <p className="mt-2 text-sm leading-6" style={{ color: "var(--muted)" }}>
          {trip.summary}
        </p>
        <div className="mt-4 flex items-center justify-between text-sm font-semibold">
          <span>{formatDate(trip.departsAt)}</span>
          <span className="hearth-price">{money(trip.priceCents, trip.currency)}</span>
        </div>
      </div>
    </Link>
  );
}

export function HearthHome({ agency, trips }: { agency: Agency; trips: Trip[] }) {
  return (
    <main className="hearth-home relative overflow-hidden">
      <span className="hearth-float hearth-cloud-a" aria-hidden />
      <span className="hearth-float hearth-cloud-b" aria-hidden />
      <span className="hearth-float hearth-sun" aria-hidden />
      <section className="mx-auto max-w-5xl px-5 pb-8 pt-10">
        <div className="hearth-hero rounded-[2.2rem] px-6 py-12 md:px-12">
          <p className="text-sm font-semibold" style={{ color: "var(--accent)" }}>
            Hello from {agency.city}
          </p>
          <h1 className="agency-display mt-3 max-w-2xl text-4xl leading-tight md:text-6xl">
            {agency.tagline || "Let’s plan a trip the family will actually enjoy."}
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-7" style={{ color: "var(--muted)" }}>
            Pick a trip, choose seats together, and the desk sees it instantly. Same simple booking on every theme.
          </p>
          <Link href={`/a/${agency.slug}/trips`} className="hearth-btn mt-6 inline-block px-5 py-3 font-semibold">
            Browse family trips
          </Link>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-5 pb-16">
        <h2 className="agency-display text-3xl">Trips people are booking</h2>
        <div className="hearth-carousel mt-6 flex gap-5 overflow-x-auto pb-4">
          {trips.map((trip) => (
            <div key={trip.id} className="min-w-[280px] flex-1">
              <HearthCard agency={agency} trip={trip} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
