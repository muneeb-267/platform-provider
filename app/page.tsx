import Link from "next/link";
import { getSession } from "@/lib/auth";
import { ParentFooter, ParentNav } from "@/components/parent-shell";
import { PLANS } from "@/lib/plans";
import { THEMES } from "@/lib/themes";
import { money } from "@/lib/utils";

export default async function HomePage() {
  const user = await getSession();
  return (
    <div className="min-h-screen bg-sand text-ink">
      <ParentNav user={user} />
      <main>
        <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.15fr_0.85fr] md:py-28">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-rust">Platform service for travel desks</p>
            <h1 className="mt-5 font-display text-5xl leading-[1.05] md:text-7xl">
              You hold the parent site. Agencies get a branded booking room.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink/70">
              Tourstack is one backend for every agency that still takes bookings on WhatsApp. They choose a
              theme, their clients pick seats, and the desk sees money and occupancy in the same place. You
              charge them monthly.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/signup" className="rounded-full bg-ink px-5 py-3 text-sand">
                Onboard an agency
              </Link>
              <Link href="/preview" className="rounded-full border border-ink/15 px-5 py-3">
                Walk the live sites
              </Link>
            </div>
          </div>
          <aside className="rounded-[2rem] bg-ink p-8 text-sand">
            <p className="text-xs uppercase tracking-[0.2em] text-sand/50">Same system, four front ends</p>
            <ul className="mt-6 space-y-5">
              {THEMES.map((theme) => (
                <li key={theme.id} className="border-t border-white/10 pt-4">
                  <p className="font-display text-2xl">{theme.name}</p>
                  <p className="text-sm text-sand/70">{theme.pitch}</p>
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <section className="border-y border-ink/10 bg-[#efe8d8]">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3">
            {[
              {
                title: "Parent platform",
                body: "You and your partner run Tourstack: agencies, plans, and who is paid up.",
              },
              {
                title: "Agency desk",
                body: "Rungin, Schengen, or a new name. They get the site, the seat map, and finance.",
              },
              {
                title: "Traveler booking",
                body: "Clients never see Tourstack. They see the agency brand and hold a seat.",
              },
            ].map((item) => (
              <div key={item.title}>
                <h2 className="font-display text-3xl">{item.title}</h2>
                <p className="mt-3 text-ink/70">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="font-display text-4xl">Monthly subscription</h2>
          <p className="mt-3 max-w-2xl text-ink/70">
            Agencies pay you every month. Stripe Checkout is wired for live billing; without keys the desk
            still activates in demo mode so you can run the whole product today.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PLANS.map((plan) => (
              <article
                key={plan.id}
                className={`rounded-3xl border p-6 ${plan.highlighted ? "border-ink bg-ink text-sand" : "border-ink/10 bg-white"}`}
              >
                <p className="text-sm uppercase tracking-wider opacity-70">{plan.name}</p>
                <p className="mt-3 font-display text-4xl">{money(plan.priceCents)}</p>
                <p className="mt-1 text-sm opacity-70">per month</p>
                <p className="mt-4 text-sm opacity-80">{plan.tagline}</p>
                <Link
                  href={`/signup?plan=${plan.id}`}
                  className={`mt-6 inline-block rounded-full px-4 py-2 text-sm ${plan.highlighted ? "bg-sand text-ink" : "bg-ink text-sand"}`}
                >
                  Start on {plan.name}
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
      <ParentFooter />
    </div>
  );
}
