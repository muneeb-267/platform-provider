import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getStripe } from "@/lib/stripe";

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "Webhook secret missing" }, { status: 500 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  const raw = await request.text();
  let event;
  try {
    event = getStripe().webhooks.constructEvent(raw, signature, secret);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const agencyId = session.metadata?.agencyId ?? session.client_reference_id;
    if (agencyId && session.mode === "subscription") {
      await prisma.agency.update({
        where: { id: agencyId },
        data: {
          subscriptionStatus: "active",
          stripeCustomerId: session.customer ? String(session.customer) : undefined,
          stripeSubscriptionId: session.subscription ? String(session.subscription) : undefined,
        },
      });
    }
  }

  if (
    event.type === "customer.subscription.updated" ||
    event.type === "customer.subscription.deleted"
  ) {
    const subscription = event.data.object;
    const agencyId = subscription.metadata?.agencyId;
    const statusMap: Record<string, string> = {
      active: "active",
      trialing: "trial",
      past_due: "past_due",
      canceled: "canceled",
      unpaid: "past_due",
      incomplete: "incomplete",
    };
    if (agencyId) {
      await prisma.agency.update({
        where: { id: agencyId },
        data: {
          subscriptionStatus: statusMap[subscription.status] ?? subscription.status,
          stripeSubscriptionId: subscription.id,
        },
      });
    }
  }

  return NextResponse.json({ received: true });
}
