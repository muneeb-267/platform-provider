import Link from "next/link";
import { getSession } from "@/lib/auth";
import { ParentFooter, ParentNav } from "@/components/parent-shell";
import { DEMO_DESKS, FEATURE_TOUR } from "@/lib/preview";

export default async function PreviewPage() {
  const user = await getSession();
  return (
    <div className="min-h-screen bg-sand">
      <ParentNav user={user} />
      <main className="mx-auto max-w-6xl px-6 py-14">
        <p className="text-sm uppercase tracking-[0.22em] text-rust">Live evaluation</p>
        <h1 className="mt-3 font-display text-5xl md:text-6xl">Walk the product site by site.</h1>
        <p className="mt-4 max-w-2xl text-lg text-ink/70">
          This is a working platform, not a slide deck. Open each live website, click the features, and
          mark what you want in v1. Anything you do not need, we can cut.
        </p>

        <section className="mt-12">
          <h2 className="font-display text-3xl">1. The four agency websites</h2>
          <p className="mt-2 text-ink/65">
            Same booking engine. Four different public faces. Use the bar at the top of each site to
            jump to the next one.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {DEMO_DESKS.map((desk, index) => (
              <article key={desk.slug} className="rounded-3xl border border-ink/10 bg-white p-6">
                <p className="text-xs uppercase tracking-[0.18em] text-rust">
                  Site {index + 1} · {desk.family}
                </p>
                <h3 className="mt-2 font-display text-3xl">{desk.name}</h3>
                <p className="mt-2 text-sm text-ink/60">{desk.check}</p>
                <div className="mt-5 flex flex-wrap gap-2 text-sm">
                  <Link href={`/a/${desk.slug}`} className="rounded-full bg-ink px-4 py-2 text-sand">
                    Open live site
                  </Link>
                  <Link href={`/a/${desk.slug}/trips`} className="rounded-full border border-ink/15 px-4 py-2">
                    Book a seat
                  </Link>
                  <Link href={`/a/${desk.slug}/admin`} className="rounded-full border border-ink/15 px-4 py-2">
                    Admin
                  </Link>
                </div>
                <p className="mt-4 text-xs text-ink/50">
                  Admin login: {desk.email} / {desk.password}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-3xl">2. Feature checklist</h2>
          <p className="mt-2 max-w-2xl text-ink/65">
            Click each item. After you have used it, decide: keep, cut, or later.
          </p>
          <div className="mt-8 space-y-6">
            {FEATURE_TOUR.map((group, index) => (
              <article key={group.id} className="rounded-3xl border border-ink/10 bg-white p-6">
                <p className="text-xs uppercase tracking-[0.18em] text-rust">Feature set {index + 1}</p>
                <h3 className="mt-2 font-display text-3xl">{group.title}</h3>
                <p className="mt-2 text-ink/65">{group.why}</p>
                <ol className="mt-5 grid gap-2 md:grid-cols-2">
                  {group.steps.map((step) => (
                    <li key={step.href}>
                      <Link
                        href={step.href}
                        className="flex items-center justify-between rounded-2xl border border-ink/10 px-4 py-3 text-sm hover:border-ink/40"
                      >
                        <span>{step.label}</span>
                        <span className="text-ink/40">Open</span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-3xl bg-ink p-8 text-sand">
          <h2 className="font-display text-3xl">How to judge it</h2>
          <ul className="mt-4 space-y-3 text-sand/80">
            <li>If a template does not feel like a real agency site, say so — we keep only the ones you like.</li>
            <li>If seat maps are too much for v1, we can start with “request a booking” instead.</li>
            <li>If finance is enough as a simple list, we do not need a heavier ledger yet.</li>
            <li>Monthly billing is ready; Stripe keys can wait until you want real charges.</li>
          </ul>
          <p className="mt-6 text-sm text-sand/60">
            Parent login: platform@tourstack.test / tourstack-demo
          </p>
        </section>
      </main>
      <ParentFooter />
    </div>
  );
}
