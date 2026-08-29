import Link from "next/link";
import { getSession } from "@/lib/auth";
import { ParentFooter, ParentNav } from "@/components/parent-shell";
import { PLANS } from "@/lib/plans";
import { money } from "@/lib/utils";

export default async function PricingPage() {
  const user = await getSession();
  return (
    <div className="min-h-screen bg-sand">
      <ParentNav user={user} />
      <main className="mx-auto max-w-6xl px-6 py-16">
        <h1 className="font-display text-5xl">Charge the agency, not the traveler.</h1>
        <p className="mt-4 max-w-2xl text-ink/70">
          Tourstack bills the desk a monthly subscription. Traveler payments stay on the agency finance
          ledger. When you are ready to take traveler cards through the platform, that is a later Stripe
          Connect step — not required for v1.
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PLANS.map((plan) => (
            <article key={plan.id} className="rounded-3xl border border-ink/10 bg-white p-6">
              <h2 className="font-display text-3xl">{plan.name}</h2>
              <p className="mt-2 font-display text-4xl">{money(plan.priceCents)}</p>
              <p className="text-sm text-ink/50">USD / month</p>
              <ul className="mt-6 space-y-2 text-sm text-ink/70">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Link href={`/signup?plan=${plan.id}`} className="mt-8 inline-block rounded-full bg-ink px-4 py-2 text-sand">
                Choose {plan.name}
              </Link>
            </article>
          ))}
        </div>
      </main>
      <ParentFooter />
    </div>
  );
}
