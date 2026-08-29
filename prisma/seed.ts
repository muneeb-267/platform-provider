import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { coachSeatPlan } from "../lib/seats";

const prisma = new PrismaClient();

async function main() {
  await prisma.seat.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.trip.deleteMany();
  await prisma.user.deleteMany();
  await prisma.agency.deleteMany();

  const platformHash = await bcrypt.hash("tourstack-demo", 12);
  const runginHash = await bcrypt.hash("rungin-demo", 12);
  const schengenHash = await bcrypt.hash("schengen-demo", 12);
  const nomadHash = await bcrypt.hash("nomad-demo", 12);
  const nimbusHash = await bcrypt.hash("nimbus-demo", 12);

  await prisma.user.create({
    data: {
      email: "platform@tourstack.test",
      passwordHash: platformHash,
      name: "Syed Muneeb",
      role: "PLATFORM_ADMIN",
    },
  });

  const rungin = await prisma.agency.create({
    data: {
      slug: "rungin",
      name: "Rungin Travels",
      tagline: "Family trips on the northern roads.",
      city: "Lahore",
      country: "Pakistan",
      phone: "+92 42 111 784 646",
      email: "hello@rungin.test",
      theme: "hearth",
      planId: "growth",
      subscriptionStatus: "active",
    },
  });

  const schengen = await prisma.agency.create({
    data: {
      slug: "schengen",
      name: "Schengen",
      tagline: "Private European itineraries, written quietly.",
      city: "Dubai",
      country: "UAE",
      phone: "+971 4 555 0190",
      email: "desk@schengen.test",
      theme: "luxe",
      planId: "partner",
      subscriptionStatus: "active",
    },
  });

  const ridge = await prisma.agency.create({
    data: {
      slug: "ridge",
      name: "Ridge Overland",
      tagline: "Night buses and high passes.",
      city: "Islamabad",
      country: "Pakistan",
      phone: "+92 51 111 743 343",
      email: "ops@ridge.test",
      theme: "volt",
      planId: "starter",
      subscriptionStatus: "active",
    },
  });

  const nimbus = await prisma.agency.create({
    data: {
      slug: "nimbus",
      name: "Nimbus",
      tagline: "Live seats. Clean routes. Instant holds.",
      city: "Karachi",
      country: "Pakistan",
      phone: "+92 21 111 646 787",
      email: "ops@nimbus.test",
      theme: "apex",
      planId: "growth",
      subscriptionStatus: "active",
    },
  });

  await prisma.user.createMany({
    data: [
      {
        email: "admin@rungin.test",
        passwordHash: runginHash,
        name: "Ayesha Rungin",
        role: "AGENCY_ADMIN",
        agencyId: rungin.id,
      },
      {
        email: "admin@schengen.test",
        passwordHash: schengenHash,
        name: "Omar Schengen",
        role: "AGENCY_ADMIN",
        agencyId: schengen.id,
      },
      {
        email: "admin@ridge.test",
        passwordHash: nomadHash,
        name: "Kamal Ridge",
        role: "AGENCY_ADMIN",
        agencyId: ridge.id,
      },
      {
        email: "admin@nimbus.test",
        passwordHash: nimbusHash,
        name: "Sara Nimbus",
        role: "AGENCY_ADMIN",
        agencyId: nimbus.id,
      },
    ],
  });

  const nextMonth = (days: number) => {
    const date = new Date();
    date.setDate(date.getDate() + days);
    date.setHours(21, 0, 0, 0);
    return date;
  };

  const runginTrips = [
    {
      title: "Hunza Valley Coach",
      destination: "Hunza",
      origin: "Lahore",
      summary: "A two-night northern run with breakfast stops and a night in Karimabad.",
      departsAt: nextMonth(12),
      returnsAt: nextMonth(16),
      priceCents: 18500,
      vehicle: "Coach",
    },
    {
      title: "Skardu Air + Jeep",
      destination: "Skardu",
      origin: "Islamabad",
      summary: "Morning flight, jeep transfer, and three hotel nights on the Indus.",
      departsAt: nextMonth(20),
      returnsAt: nextMonth(24),
      priceCents: 42000,
      vehicle: "Air + Jeep",
    },
    {
      title: "Karachi Overnight",
      destination: "Karachi",
      origin: "Lahore",
      summary: "Business-class coach, recliner seats, and a 6am arrival.",
      departsAt: nextMonth(6),
      returnsAt: nextMonth(8),
      priceCents: 6500,
      vehicle: "Sleeper Coach",
    },
    {
      title: "Murree Weekend",
      destination: "Murree",
      origin: "Lahore",
      summary: "A gentle two-night hill trip with family rooms and an easy walk day.",
      departsAt: nextMonth(11),
      returnsAt: nextMonth(13),
      priceCents: 9800,
      vehicle: "Coach",
    },
  ];

  const schengenTrips = [
    {
      title: "Paris Weekend",
      destination: "Paris",
      origin: "Dubai",
      summary: "Friday night departure, two hotel nights, and a Monday return.",
      departsAt: nextMonth(18),
      returnsAt: nextMonth(21),
      priceCents: 89000,
      vehicle: "Air",
    },
    {
      title: "Swiss Alps Desk",
      destination: "Interlaken",
      origin: "Dubai",
      summary: "Guided five-day alpine itinerary with rail passes included.",
      departsAt: nextMonth(30),
      returnsAt: nextMonth(35),
      priceCents: 164000,
      vehicle: "Air + Rail",
    },
    {
      title: "Amsterdam Canal Week",
      destination: "Amsterdam",
      origin: "Dubai",
      summary: "A slower week: canal hotel, museum slots, and a day in Haarlem.",
      departsAt: nextMonth(40),
      returnsAt: nextMonth(47),
      priceCents: 128000,
      vehicle: "Air",
    },
  ];

  const ridgeTrips = [
    {
      title: "Deosai Night Run",
      destination: "Deosai",
      origin: "Islamabad",
      summary: "A hard overland crossing with camp kit and a dawn plateau stop.",
      departsAt: nextMonth(9),
      returnsAt: nextMonth(13),
      priceCents: 24000,
      vehicle: "4x4",
    },
    {
      title: "Coastal Highway",
      destination: "Gwadar",
      origin: "Karachi",
      summary: "Three days along the Makran coast, small group, limited seats.",
      departsAt: nextMonth(15),
      returnsAt: nextMonth(18),
      priceCents: 15500,
      vehicle: "Coach",
    },
  ];

  const nimbusTrips = [
    {
      title: "Islamabad Express",
      destination: "Islamabad",
      origin: "Karachi",
      summary: "Morning hop with live seat inventory and a same-day return option.",
      departsAt: nextMonth(4),
      returnsAt: nextMonth(4),
      priceCents: 22000,
      vehicle: "Air",
    },
    {
      title: "Istanbul Weekend",
      destination: "Istanbul",
      origin: "Karachi",
      summary: "Two nights, one connection, and a seat map that updates as holds land.",
      departsAt: nextMonth(22),
      returnsAt: nextMonth(25),
      priceCents: 76000,
      vehicle: "Air",
    },
    {
      title: "London Desk",
      destination: "London",
      origin: "Karachi",
      summary: "A weekday business route with clear availability and instant confirmation.",
      departsAt: nextMonth(28),
      returnsAt: nextMonth(32),
      priceCents: 118000,
      vehicle: "Air",
    },
  ];

  async function seedTrips(
    agencyId: string,
    trips: Array<{
      title: string;
      destination: string;
      origin: string;
      summary: string;
      departsAt: Date;
      returnsAt: Date;
      priceCents: number;
      vehicle: string;
    }>,
  ) {
    for (const trip of trips) {
      const created = await prisma.trip.create({
        data: { ...trip, agencyId },
      });
      await prisma.seat.createMany({
        data: coachSeatPlan(10).map((seat) => ({
          ...seat,
          tripId: created.id,
        })),
      });
    }
  }

  await seedTrips(rungin.id, runginTrips);
  await seedTrips(schengen.id, schengenTrips);
  await seedTrips(ridge.id, ridgeTrips);
  await seedTrips(nimbus.id, nimbusTrips);

  const hunza = await prisma.trip.findFirstOrThrow({
    where: { title: "Hunza Valley Coach" },
    include: { seats: true },
  });
  const taken = hunza.seats.filter((seat) => ["1A", "1B", "2C", "4D"].includes(seat.label));
  const booking = await prisma.booking.create({
    data: {
      reference: "TS-DEMO01",
      agencyId: rungin.id,
      tripId: hunza.id,
      guestName: "Hassan Malik",
      guestEmail: "hassan@example.com",
      guestPhone: "+92 300 555 0101",
      notes: "Window pair if possible.",
      amountCents: hunza.priceCents * taken.length,
      status: "paid",
      paidAt: new Date(),
    },
  });
  await prisma.seat.updateMany({
    where: { id: { in: taken.map((seat) => seat.id) } },
    data: { status: "booked", bookingId: booking.id },
  });

  const paris = await prisma.trip.findFirstOrThrow({
    where: { title: "Paris Weekend" },
    include: { seats: true },
  });
  const parisTaken = paris.seats.filter((seat) => ["3A", "3B"].includes(seat.label));
  const parisBooking = await prisma.booking.create({
    data: {
      reference: "TS-DEMO02",
      agencyId: schengen.id,
      tripId: paris.id,
      guestName: "Lina Farooq",
      guestEmail: "lina@example.com",
      guestPhone: "+971 50 555 0144",
      amountCents: paris.priceCents * parisTaken.length,
      status: "confirmed",
    },
  });
  await prisma.seat.updateMany({
    where: { id: { in: parisTaken.map((seat) => seat.id) } },
    data: { status: "booked", bookingId: parisBooking.id },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
