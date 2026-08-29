"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "./prisma";
import {
  clearSession,
  createSession,
  getSession,
  hashPassword,
  homeFor,
  loginWithPassword,
} from "./auth";
import { bookingReference, slugify } from "./utils";
import { isThemeId } from "./themes";
import { type PlanId } from "./plans";
import { coachSeatPlan } from "./seats";
import { createBillingPortal, createSubscriptionCheckout, stripeConfigured } from "./stripe";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(4),
});

export async function loginAction(_prev: { error?: string } | null, formData: FormData) {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: "Enter a valid email and password." };
  }
  const user = await loginWithPassword(parsed.data.email, parsed.data.password);
  if (!user) {
    return { error: "Those credentials do not match an account." };
  }
  redirect(homeFor(user));
}

export async function logoutAction() {
  await clearSession();
  redirect("/login");
}

const signupSchema = z.object({
  agencyName: z.string().min(2),
  slug: z.string().optional(),
  city: z.string().min(2),
  country: z.string().min(2),
  adminName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  theme: z.string(),
  planId: z.string(),
});

export async function signupAction(_prev: { error?: string } | null, formData: FormData) {
  const parsed = signupSchema.safeParse({
    agencyName: formData.get("agencyName"),
    slug: formData.get("slug"),
    city: formData.get("city"),
    country: formData.get("country"),
    adminName: formData.get("adminName"),
    email: formData.get("email"),
    password: formData.get("password"),
    theme: formData.get("theme"),
    planId: formData.get("planId"),
  });
  if (!parsed.success) {
    return { error: "Check the form. Every field is required, and the password needs 8 characters." };
  }
  if (!isThemeId(parsed.data.theme)) {
    return { error: "Choose one of the four templates." };
  }
  if (!["starter", "growth", "partner"].includes(parsed.data.planId)) {
    return { error: "Choose a monthly plan." };
  }

  const slug = slugify(parsed.data.slug || parsed.data.agencyName);
  if (!slug) return { error: "That agency name does not make a usable web address." };

  const taken = await prisma.agency.findUnique({ where: { slug } });
  if (taken) return { error: "That site address is already in use. Try another." };

  const email = parsed.data.email.toLowerCase().trim();
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) return { error: "An account with that email already exists. Sign in instead." };

  const agency = await prisma.agency.create({
    data: {
      slug,
      name: parsed.data.agencyName.trim(),
      tagline: "A new Tourstack desk.",
      city: parsed.data.city.trim(),
      country: parsed.data.country.trim(),
      email,
      theme: parsed.data.theme,
      planId: parsed.data.planId,
      subscriptionStatus: "incomplete",
      users: {
        create: {
          email,
          passwordHash: await hashPassword(parsed.data.password),
          name: parsed.data.adminName.trim(),
          role: "AGENCY_ADMIN",
        },
      },
    },
    include: { users: true },
  });

  const admin = agency.users[0];
  await createSession({
    id: admin.id,
    email: admin.email,
    name: admin.name,
    role: "AGENCY_ADMIN",
    agencyId: agency.id,
    agencySlug: agency.slug,
  });

  redirect(`/billing?plan=${agency.planId}`);
}

export async function startCheckoutAction(planId: PlanId) {
  const user = await getSession();
  if (!user?.agencyId || !user.agencySlug) {
    redirect("/login");
  }
  const agency = await prisma.agency.findUniqueOrThrow({ where: { id: user.agencyId } });
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  if (!stripeConfigured()) {
    await prisma.agency.update({
      where: { id: agency.id },
      data: {
        planId,
        subscriptionStatus: "active",
      },
    });
    revalidatePath(`/a/${agency.slug}`);
    redirect(`/a/${agency.slug}/admin?subscribed=demo`);
  }

  const checkout = await createSubscriptionCheckout({
    planId,
    agencyId: agency.id,
    agencyName: agency.name,
    email: agency.email,
    customerId: agency.stripeCustomerId,
    successUrl: `${appUrl}/billing/success?session_id={CHECKOUT_SESSION_ID}`,
    cancelUrl: `${appUrl}/billing?plan=${planId}`,
  });

  await prisma.agency.update({
    where: { id: agency.id },
    data: { stripeCustomerId: checkout.customerId, planId },
  });

  if (!checkout.url) {
    throw new Error("Stripe did not return a checkout URL");
  }
  redirect(checkout.url);
}

export async function openPortalAction() {
  const user = await getSession();
  if (!user?.agencyId) redirect("/login");
  const agency = await prisma.agency.findUniqueOrThrow({ where: { id: user.agencyId } });
  if (!agency.stripeCustomerId || !stripeConfigured()) {
    redirect(`/a/${agency.slug}/admin/settings`);
  }
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const url = await createBillingPortal(
    agency.stripeCustomerId,
    `${appUrl}/a/${agency.slug}/admin/settings`,
  );
  redirect(url);
}

const bookingSchema = z.object({
  tripId: z.string(),
  slug: z.string(),
  guestName: z.string().min(2),
  guestEmail: z.string().email(),
  guestPhone: z.string().min(6),
  notes: z.string().optional(),
  seats: z.string(),
});

export async function createBookingAction(_prev: { error?: string } | null, formData: FormData) {
  const parsed = bookingSchema.safeParse({
    tripId: formData.get("tripId"),
    slug: formData.get("slug"),
    guestName: formData.get("guestName"),
    guestEmail: formData.get("guestEmail"),
    guestPhone: formData.get("guestPhone"),
    notes: formData.get("notes") ?? "",
    seats: formData.get("seats"),
  });
  if (!parsed.success) {
    return { error: "Add your name, a real email, a phone number, and at least one seat." };
  }
  const labels = parsed.data.seats
    .split(",")
    .map((label) => label.trim())
    .filter(Boolean);
  if (labels.length === 0) {
    return { error: "Select one or more seats on the map." };
  }

  const trip = await prisma.trip.findUnique({
    where: { id: parsed.data.tripId },
    include: { agency: true, seats: true },
  });
  if (!trip || trip.agency.slug !== parsed.data.slug || !trip.published) {
    return { error: "That departure is no longer available." };
  }
  if (trip.agency.subscriptionStatus !== "active" && trip.agency.subscriptionStatus !== "trial") {
    return { error: "This desk is not taking bookings right now." };
  }

  const selected = trip.seats.filter((seat) => labels.includes(seat.label));
  if (selected.length !== labels.length || selected.some((seat) => seat.status !== "available")) {
    return { error: "One of those seats was just taken. Refresh and choose again." };
  }

  const booking = await prisma.$transaction(async (tx) => {
    const created = await tx.booking.create({
      data: {
        reference: bookingReference(),
        agencyId: trip.agencyId,
        tripId: trip.id,
        guestName: parsed.data.guestName.trim(),
        guestEmail: parsed.data.guestEmail.toLowerCase().trim(),
        guestPhone: parsed.data.guestPhone.trim(),
        notes: parsed.data.notes?.trim() ?? "",
        amountCents: trip.priceCents * selected.length,
        currency: trip.currency,
        status: "confirmed",
      },
    });
    await tx.seat.updateMany({
      where: { id: { in: selected.map((seat) => seat.id) }, status: "available" },
      data: { status: "booked", bookingId: created.id },
    });
    const locked = await tx.seat.count({
      where: { bookingId: created.id },
    });
    if (locked !== selected.length) {
      throw new Error("SEAT_RACE");
    }
    return created;
  }).catch((error: unknown) => {
    if (error instanceof Error && error.message === "SEAT_RACE") return null;
    throw error;
  });

  if (!booking) {
    return { error: "Those seats moved while you were booking. Choose again." };
  }

  revalidatePath(`/a/${trip.agency.slug}`);
  redirect(`/a/${trip.agency.slug}/booking/${booking.reference}`);
}

async function requireAgencyAdmin(slug: string) {
  const user = await getSession();
  if (!user) redirect("/login");
  if (user.role === "PLATFORM_ADMIN") {
    const agency = await prisma.agency.findUnique({ where: { slug } });
    if (!agency) redirect("/platform");
    return { user, agency };
  }
  if (user.role !== "AGENCY_ADMIN" || user.agencySlug !== slug) {
    redirect("/");
  }
  const agency = await prisma.agency.findUnique({ where: { slug } });
  if (!agency) redirect("/");
  return { user, agency };
}

export async function updateThemeAction(slug: string, theme: string) {
  const { agency } = await requireAgencyAdmin(slug);
  if (!isThemeId(theme)) return;
  await prisma.agency.update({ where: { id: agency.id }, data: { theme } });
  revalidatePath(`/a/${slug}`);
  revalidatePath(`/a/${slug}/admin`);
}

export async function updateAgencyProfileAction(slug: string, formData: FormData) {
  const { agency } = await requireAgencyAdmin(slug);
  const name = String(formData.get("name") ?? "").trim();
  const tagline = String(formData.get("tagline") ?? "").trim();
  const city = String(formData.get("city") ?? "").trim();
  const country = String(formData.get("country") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  if (!name) return;
  await prisma.agency.update({
    where: { id: agency.id },
    data: { name, tagline, city, country, phone },
  });
  revalidatePath(`/a/${slug}`);
}

const tripSchema = z.object({
  title: z.string().min(3),
  destination: z.string().min(2),
  origin: z.string().min(2),
  summary: z.string().min(8),
  departsAt: z.string(),
  returnsAt: z.string().optional(),
  price: z.string(),
  vehicle: z.string().min(2),
});

export async function createTripAction(slug: string, formData: FormData) {
  const { agency } = await requireAgencyAdmin(slug);
  const parsed = tripSchema.safeParse({
    title: formData.get("title"),
    destination: formData.get("destination"),
    origin: formData.get("origin"),
    summary: formData.get("summary"),
    departsAt: formData.get("departsAt"),
    returnsAt: formData.get("returnsAt") || undefined,
    price: formData.get("price"),
    vehicle: formData.get("vehicle"),
  });
  if (!parsed.success) {
    redirect(`/a/${slug}/admin/trips/new?error=1`);
  }
  const priceCents = Math.round(Number(parsed.data.price) * 100);
  if (!Number.isFinite(priceCents) || priceCents <= 0) {
    redirect(`/a/${slug}/admin/trips/new?error=1`);
  }
  const trip = await prisma.trip.create({
    data: {
      agencyId: agency.id,
      title: parsed.data.title,
      destination: parsed.data.destination,
      origin: parsed.data.origin,
      summary: parsed.data.summary,
      departsAt: new Date(parsed.data.departsAt),
      returnsAt: parsed.data.returnsAt ? new Date(parsed.data.returnsAt) : null,
      priceCents,
      vehicle: parsed.data.vehicle,
    },
  });
  await prisma.seat.createMany({
    data: coachSeatPlan(10).map((seat) => ({ ...seat, tripId: trip.id })),
  });
  redirect(`/a/${slug}/admin/trips/${trip.id}`);
}

export async function markBookingPaidAction(slug: string, bookingId: string) {
  const { agency } = await requireAgencyAdmin(slug);
  await prisma.booking.updateMany({
    where: { id: bookingId, agencyId: agency.id },
    data: { status: "paid", paidAt: new Date() },
  });
  revalidatePath(`/a/${slug}/admin`);
}

export async function cancelBookingAction(slug: string, bookingId: string) {
  const { agency } = await requireAgencyAdmin(slug);
  await prisma.$transaction([
    prisma.seat.updateMany({
      where: { bookingId, trip: { agencyId: agency.id } },
      data: { status: "available", bookingId: null },
    }),
    prisma.booking.updateMany({
      where: { id: bookingId, agencyId: agency.id },
      data: { status: "cancelled" },
    }),
  ]);
  revalidatePath(`/a/${slug}/admin`);
}

export async function setAgencyStatusAction(agencyId: string, status: string) {
  const user = await getSession();
  if (user?.role !== "PLATFORM_ADMIN") redirect("/login");
  await prisma.agency.update({ where: { id: agencyId }, data: { subscriptionStatus: status } });
  revalidatePath("/platform");
}
