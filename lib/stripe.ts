import Stripe from "stripe";
import { getPlan, type PlanId } from "./plans";
import { randomSuffix } from "./utils";

export function stripeConfigured() {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

export function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error("STRIPE_SECRET_KEY is not set");
  }
  return new Stripe(key);
}

export async function priceForPlan(planId: PlanId) {
  const stripe = getStripe();
  const plan = getPlan(planId);
  const lookupKey = `tourstack_${plan.id}_monthly`;
  const existing = await stripe.prices.list({ lookup_keys: [lookupKey], limit: 1 });
  if (existing.data[0]) return existing.data[0];

  const product = await stripe.products.create({
    name: `Tourstack ${plan.name}`,
    description: plan.tagline,
  });

  return stripe.prices.create({
    product: product.id,
    currency: "usd",
    unit_amount: plan.priceCents,
    recurring: { interval: "month" },
    lookup_key: lookupKey,
  });
}

export async function createSubscriptionCheckout(input: {
  planId: PlanId;
  agencyId: string;
  agencyName: string;
  email: string;
  customerId?: string | null;
  successUrl: string;
  cancelUrl: string;
}) {
  const stripe = getStripe();
  const price = await priceForPlan(input.planId);
  const customer =
    input.customerId ??
    (
      await stripe.customers.create({
        email: input.email,
        name: input.agencyName,
        metadata: { agencyId: input.agencyId },
      })
    ).id;

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer,
    client_reference_id: input.agencyId,
    success_url: input.successUrl,
    cancel_url: input.cancelUrl,
    line_items: [{ price: price.id, quantity: 1 }],
    subscription_data: {
      metadata: { agencyId: input.agencyId, planId: input.planId },
    },
    metadata: { agencyId: input.agencyId, planId: input.planId },
    // Tags this flow in the Stripe Dashboard on API versions that support it.
    integration_identifier: `tourstack_sub_${randomSuffix()}`,
  } as Stripe.Checkout.SessionCreateParams);

  return { url: session.url, customerId: customer, sessionId: session.id };
}

export async function createBillingPortal(customerId: string, returnUrl: string) {
  const stripe = getStripe();
  const portal = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });
  return portal.url;
}
