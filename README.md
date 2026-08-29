# Tourstack

A white-label platform for travel agencies that do not have a website yet.

You (or your partner) run the **parent site**. Each agency gets its own branded booking site, an admin desk, seat maps, and a finance ledger. The backend is shared. The agency chooses one of four front-end templates. You charge them a monthly subscription.

## What v1 includes

- Parent marketing site, pricing, and onboarding
- Parent admin for every tenant and subscription status
- Four live templates: **Luxe**, **Volt**, **Hearth**, and **Apex**
- Shared booking UX: same 2–2 seat map, guest fields, and confirmation on every template
- Agency public site with trip catalog and seat booking
- Agency admin: trips, bookings, finance, theme switch, profile
- Stripe Checkout for monthly plans, plus a demo-activation path when keys are not set
- Signed-in roles: platform owner and agency admin

Working name is Tourstack. Rename the parent brand whenever you want — the tenancy model does not depend on it.

## Demo desks

After `npm run setup`:

| Role | Email | Password | Opens |
| --- | --- | --- | --- |
| Parent | platform@tourstack.test | tourstack-demo | `/platform` |
| Schengen (Luxe) | admin@schengen.test | schengen-demo | `/a/schengen` |
| Ridge Overland (Volt) | admin@ridge.test | nomad-demo | `/a/ridge` |
| Rungin Travels (Hearth) | admin@rungin.test | rungin-demo | `/a/rungin` |
| Nimbus (Apex) | admin@nimbus.test | nimbus-demo | `/a/nimbus` |

## Run it

```bash
npm install
npm run setup
npm run dev
```

Open [http://localhost:3000/preview](http://localhost:3000/preview) and walk each live agency site.

The preview page is the product tour: four websites, then booking, admin, finance, theme switch, and the parent desk. Use it to keep or cut features.

## Stripe monthly billing

The product bills **agencies**, not travelers.

Set these in `.env` when you want live Checkout instead of demo activation:

```
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
NEXT_PUBLIC_APP_URL=
```

Use a [restricted test key](https://docs.stripe.com/keys/restricted-api-keys) rather than a full secret key. Point a webhook at `/api/stripe/webhook` for `checkout.session.completed` and `customer.subscription.*`.

If you will charge US or EU agencies, enable [Stripe Tax for recurring payments](https://docs.stripe.com/billing/taxes/collect-taxes) and complete a registration before turning tax on. Tourstack does not enable `automatic_tax` until that is in place.

Traveler card collection on behalf of each agency is a later Stripe Connect step. v1 keeps traveler money on the agency finance ledger (mark paid / outstanding).

## Booking stays the same on every template

The four public sites are different products visually. The booking desk is not.

- Trip page always shows route, title, departs / price / open seats, then **Choose seats**
- Seat map is always a 2–2 coach with an aisle, click to toggle, labels like `1A`
- Guest fields are always name, email, phone, notes, then **Confirm booking**
- Confirmation always shows reference, seats, amount, and status

Only type, color, motion, and marketing layout change. A traveler who booked on Luxe can book on Volt without learning a new flow.

## Stack

Next.js 15, TypeScript, Tailwind, Prisma, SQLite, Stripe Billing + Checkout.
