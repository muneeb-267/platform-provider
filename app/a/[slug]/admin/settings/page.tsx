import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { openPortalAction, updateAgencyProfileAction } from "@/lib/actions";
import { stripeConfigured } from "@/lib/stripe";
import { getPlan } from "@/lib/plans";
import Link from "next/link";

export default async function AdminSettingsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const agency = await prisma.agency.findUnique({ where: { slug } });
  if (!agency) notFound();
  const plan = getPlan(agency.planId);

  return (
    <main className="max-w-xl">
      <h1 className="agency-display text-4xl">Desk settings</h1>
      <form action={updateAgencyProfileAction.bind(null, slug)} className="mt-8 grid gap-4">
        <label className="text-sm">
          Agency name
          <input name="name" defaultValue={agency.name} className="mt-1 w-full rounded-lg border px-3 py-2" style={{ borderColor: "var(--line)", background: "var(--card)" }} />
        </label>
        <label className="text-sm">
          Tagline
          <input name="tagline" defaultValue={agency.tagline} className="mt-1 w-full rounded-lg border px-3 py-2" style={{ borderColor: "var(--line)", background: "var(--card)" }} />
        </label>
        <label className="text-sm">
          City
          <input name="city" defaultValue={agency.city} className="mt-1 w-full rounded-lg border px-3 py-2" style={{ borderColor: "var(--line)", background: "var(--card)" }} />
        </label>
        <label className="text-sm">
          Country
          <input name="country" defaultValue={agency.country} className="mt-1 w-full rounded-lg border px-3 py-2" style={{ borderColor: "var(--line)", background: "var(--card)" }} />
        </label>
        <label className="text-sm">
          Phone
          <input name="phone" defaultValue={agency.phone} className="mt-1 w-full rounded-lg border px-3 py-2" style={{ borderColor: "var(--line)", background: "var(--card)" }} />
        </label>
        <button className="rounded-full px-4 py-3 text-sm" style={{ background: "var(--accent)", color: "var(--accent-ink)" }}>
          Save profile
        </button>
      </form>
      <section className="mt-10 rounded-2xl border p-5" style={{ borderColor: "var(--line)" }}>
        <h2 className="agency-display text-2xl">Subscription</h2>
        <p className="mt-2 text-sm">
          {plan.name} · {agency.subscriptionStatus}
        </p>
        <div className="mt-4 flex gap-3 text-sm">
          <Link href="/billing" className="underline">
            Change plan
          </Link>
          {stripeConfigured() && agency.stripeCustomerId ? (
            <form action={openPortalAction}>
              <button className="underline">Open Stripe portal</button>
            </form>
          ) : null}
        </div>
      </section>
    </main>
  );
}
