import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ParentFooter, ParentNav } from "@/components/parent-shell";
import { PLANS, type PlanId } from "@/lib/plans";
import { startCheckoutAction } from "@/lib/actions";
import { stripeConfigured } from "@/lib/stripe";
import { money } from "@/lib/utils";

export default async function BillingPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const user = await getSession();
  if (!user?.agencyId) redirect("/login");
  const agency = await prisma.agency.findUniqueOrThrow({ where: { id: user.agencyId } });
  const { plan } = await searchParams;
  const selected = (PLANS.some((item) => item.id === plan) ? plan : agency.planId) as PlanId;
  const stripeOn = stripeConfigured();

  return (
    <div className="min-h-screen bg-sand">
      <ParentNav user={user} />
      <main className="mx-auto max-w-3xl px-6 py-16">
        <p className="text-sm uppercase tracking-[0.2em] text-rust">{agency.name}</p>
        <h1 className="mt-3 font-display text-5xl">Monthly subscription</h1>
        <p className="mt-4 text-ink/70">
          {stripeOn
            ? "Checkout opens Stripe in subscription mode. The desk turns active after payment."
            : "Stripe keys are not configured on this machine, so activation stays in demo mode. Add a restricted test key later to take real monthly payments."}
        </p>
        <div className="mt-10 space-y-4">
          {PLANS.map((item) => (
            <form key={item.id} action={startCheckoutAction.bind(null, item.id)} className="rounded-3xl border border-ink/10 bg-white p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-3xl">{item.name}</h2>
                  <p className="text-ink/60">{item.tagline}</p>
                </div>
                <p className="font-display text-3xl">{money(item.priceCents)}</p>
              </div>
              <button className="mt-5 rounded-full bg-ink px-4 py-2 text-sand">
                {selected === item.id ? (stripeOn ? "Pay with Stripe" : "Activate demo") : `Switch to ${item.name}`}
              </button>
            </form>
          ))}
        </div>
      </main>
      <ParentFooter />
    </div>
  );
}
