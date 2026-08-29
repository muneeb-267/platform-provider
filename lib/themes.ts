export type ThemeId = "atlas" | "nomad" | "harbor";

export type Theme = {
  id: ThemeId;
  name: string;
  pitch: string;
  mood: string;
};

export const THEMES: Theme[] = [
  {
    id: "atlas",
    name: "Atlas",
    pitch: "Editorial and light. For agencies that sell considered itineraries.",
    mood: "Cream paper, forest type, quiet luxury.",
  },
  {
    id: "nomad",
    name: "Nomad",
    pitch: "Dark and kinetic. For adventure desks and overland operators.",
    mood: "Charcoal, amber tickets, night departure.",
  },
  {
    id: "harbor",
    name: "Harbor",
    pitch: "Classic high-street travel. Navy, brass, and a brochure desk.",
    mood: "Heritage agency, gold rules, formal welcome.",
  },
];

export function getTheme(id: string): Theme {
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0];
}

export function isThemeId(value: string): value is ThemeId {
  return THEMES.some((theme) => theme.id === value);
}
