export type PlanId = "starter" | "growth" | "partner";

export type Plan = {
  id: PlanId;
  name: string;
  priceCents: number;
  tagline: string;
  features: string[];
  highlighted?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    priceCents: 4900,
    tagline: "One live agency site and the booking desk.",
    features: [
      "One branded website",
      "Choose any of the four templates",
      "Seat maps and guest bookings",
      "Admin panel and finance ledger",
      "Email support",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    priceCents: 9900,
    tagline: "The plan most agencies start on.",
    features: [
      "Everything in Starter",
      "Unlimited published trips",
      "Switch templates anytime",
      "Finance export-ready ledger",
      "Priority onboarding",
    ],
    highlighted: true,
  },
  {
    id: "partner",
    name: "Partner",
    priceCents: 19900,
    tagline: "For groups running more than one desk.",
    features: [
      "Everything in Growth",
      "White-glove launch help",
      "Custom domain on the roadmap",
      "Shared finance review",
      "Named partner contact",
    ],
  },
];

export function getPlan(id: string) {
  return PLANS.find((plan) => plan.id === id) ?? PLANS[1];
}
