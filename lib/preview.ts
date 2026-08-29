export const DEMO_DESKS = [
  {
    slug: "schengen",
    name: "Schengen",
    themeName: "Luxe",
    family: "Luxury / Minimalist",
    email: "admin@schengen.test",
    password: "schengen-demo",
    check: "Does a high-end desk need this quiet look, or is it too empty?",
  },
  {
    slug: "ridge",
    name: "Ridge Overland",
    themeName: "Volt",
    family: "Bold / Adventurous",
    email: "admin@ridge.test",
    password: "nomad-demo",
    check: "Is the energy right for expedition brands, or too loud?",
  },
  {
    slug: "rungin",
    name: "Rungin Travels",
    themeName: "Hearth",
    family: "Warm / Family-friendly",
    email: "admin@rungin.test",
    password: "rungin-demo",
    check: "Would a family agency trust this, or does it feel childish?",
  },
  {
    slug: "nimbus",
    name: "Nimbus",
    themeName: "Apex",
    family: "Sleek / Modern tech",
    email: "admin@nimbus.test",
    password: "nimbus-demo",
    check: "Does the app-like desk help, or do agencies want something warmer?",
  },
] as const;

export const FEATURE_TOUR = [
  {
    id: "parent",
    title: "Parent site",
    why: "This is the site you and your partner hold. Agencies never need to see it.",
    steps: [
      { label: "Marketing home", href: "/" },
      { label: "Four templates", href: "/themes" },
      { label: "Monthly pricing", href: "/pricing" },
      { label: "Agency signup", href: "/signup" },
    ],
  },
  {
    id: "sites",
    title: "Four live agency sites",
    why: "Open each public site. Decide which templates you want to sell. You can drop any of them.",
    steps: [
      { label: "Schengen · Luxe", href: "/a/schengen" },
      { label: "Ridge · Volt", href: "/a/ridge" },
      { label: "Rungin · Hearth", href: "/a/rungin" },
      { label: "Nimbus · Apex", href: "/a/nimbus" },
    ],
  },
  {
    id: "booking",
    title: "Traveler booking",
    why: "Same flow on every template. Try it as a customer, then decide if seat maps are v1 or later.",
    steps: [
      { label: "Pick a Luxe journey", href: "/a/schengen/trips" },
      { label: "Pick a Volt departure", href: "/a/ridge/trips" },
      { label: "Hold a seat on Nimbus", href: "/a/nimbus/trips" },
    ],
  },
  {
    id: "admin",
    title: "Agency admin desk",
    why: "Sign in as an agency. This is what you sell them monthly.",
    steps: [
      { label: "Sign in", href: "/login" },
      { label: "Schengen desk", href: "/a/schengen/admin" },
      { label: "Trips + new departure", href: "/a/schengen/admin/trips" },
      { label: "Bookings (mark paid / cancel)", href: "/a/schengen/admin/bookings" },
      { label: "Finance ledger", href: "/a/schengen/admin/finance" },
      { label: "Switch template", href: "/a/schengen/admin/theme" },
      { label: "Desk settings", href: "/a/schengen/admin/settings" },
    ],
  },
  {
    id: "platform",
    title: "Your parent admin",
    why: "Sign in as platform@tourstack.test. This is only for you.",
    steps: [
      { label: "Parent desk", href: "/platform" },
      { label: "Activate a subscription", href: "/billing" },
    ],
  },
] as const;

export function isDemoSlug(slug: string) {
  return DEMO_DESKS.some((desk) => desk.slug === slug);
}
