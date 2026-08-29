const TONES: Record<string, { from: string; to: string }> = {
  Hunza: { from: "#7a8f6a", to: "#d6c7a1" },
  Skardu: { from: "#4d6a86", to: "#c5b39a" },
  Karachi: { from: "#c9855a", to: "#f0d2a8" },
  Paris: { from: "#3d3a38", to: "#c9b49a" },
  Interlaken: { from: "#4a5c4a", to: "#d7e1d4" },
  Amsterdam: { from: "#5a6d7c", to: "#e4d5c2" },
  Deosai: { from: "#2c3530", to: "#c45a24" },
  Gwadar: { from: "#1d3a4a", to: "#e07a2f" },
  Murree: { from: "#6b8f71", to: "#f3c6a0" },
  Istanbul: { from: "#2b3a55", to: "#8fb7d6" },
  London: { from: "#2a3140", to: "#9aa7bd" },
  Islamabad: { from: "#3d5c4a", to: "#d7e4c8" },
};

export function destinationTone(destination: string) {
  return TONES[destination] ?? { from: "#5a5a5a", to: "#d8d0c4" };
}
