import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getStripe } from "@/lib/stripe";
import { ParentFooter, ParentNav } from "@/components/parent-shell";
import Link from "next/link";

export default async function BillingSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const user = await getSession();
  if (!user?.agencyId || !user.agencySlug) redirect("/login");
  const { session_id: sessionId } = await searchParams;

  if (sessionId) {
    const session = await getStripe().checkout.sessions.retrieve(sessionId);
    if (session.customer && session.subscription) {
      await prisma.agency.update({
        where: { id: user.agencyId },
        data: {
          subscriptionStatus: "active",
          stripeCustomerId: String(session.customer),
          stripeSubscriptionId: String(session.subscription),
        },
      });
    }
  }

  return (
    <div className="min-h-screen bg-sand">
      <ParentNav user={user} />
      <main className="mx-auto max-w-2xl px-6 py-20">
        <h1 className="font-display text-5xl">The desk is live.</h1>
        <p className="mt-4 text-ink/70">
          Subscription is marked active. Your clients can book on the public site, and your admin can
          change the theme at any time.
        </p>
        <Link
          href={`/a/${user.agencySlug}/admin`}
          className="mt-8 inline-block rounded-full bg-ink px-5 py-3 text-sand"
        >
          Open the admin desk
        </Link>
      </main>
      <ParentFooter />
    </div>
  );
}
