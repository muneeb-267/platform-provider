export type ThemeId = "luxe" | "volt" | "hearth" | "apex";

export type Theme = {
  id: ThemeId;
  name: string;
  family: string;
  pitch: string;
  mood: string;
  demoSlug: string;
};

const LEGACY: Record<string, ThemeId> = {
  atlas: "luxe",
  harbor: "luxe",
  nomad: "volt",
};

export const THEMES: Theme[] = [
  {
    id: "luxe",
    name: "Luxe",
    family: "Luxury / Minimalist",
    pitch: "Quiet, expensive, and spare. For private desks and high-end itineraries.",
    mood: "Charcoal, cream, a single gold line.",
    demoSlug: "schengen",
  },
  {
    id: "volt",
    name: "Volt",
    family: "Bold / Adventurous",
    pitch: "High-energy expedition branding. For overland and extreme desks.",
    mood: "Black ground, electric orange, chunky type.",
    demoSlug: "ridge",
  },
  {
    id: "hearth",
    name: "Hearth",
    family: "Warm / Family-friendly",
    pitch: "Soft, rounded, and reassuring. For family and group tours.",
    mood: "Coral, sand, sky blue, and a springy lift.",
    demoSlug: "rungin",
  },
  {
    id: "apex",
    name: "Apex",
    family: "Sleek / Modern tech",
    pitch: "A travel-tech app on the web. Crisp grids and live availability.",
    mood: "White, cool gray, electric blue glow.",
    demoSlug: "nimbus",
  },
];

export function normalizeThemeId(id: string): ThemeId {
  if (THEMES.some((theme) => theme.id === id)) return id as ThemeId;
  return LEGACY[id] ?? "luxe";
}

export function getTheme(id: string): Theme {
  return THEMES.find((theme) => theme.id === normalizeThemeId(id)) ?? THEMES[0];
}

export function isThemeId(value: string): value is ThemeId {
  return THEMES.some((theme) => theme.id === value) || value in LEGACY;
}
