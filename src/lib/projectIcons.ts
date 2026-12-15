export const PROJECT_ICONS: Record<string, string | null> = {
  parchi: "/works/parchi-icon.png",
  bagdaddy: "/works/bagdaddy-icon.png",
  packdaddy: "/works/packdaddy-favicon.svg",
  journally: "/works/journally-favicon.ico",
  "align-network": null,
  gitwise: null,
  weft: null,
  whirligig: null,
};

export const PROJECT_TONES: Record<string, "filament" | "moss" | "sky" | "rose" | "gold"> = {
  parchi: "moss",
  bagdaddy: "gold",
  packdaddy: "sky",
  journally: "rose",
  "align-network": "rose",
  gitwise: "sky",
  weft: "filament",
  whirligig: "gold",
};

export function projectIcon(id: string) {
  return PROJECT_ICONS[id] ?? null;
}

export function projectTone(id: string) {
  return PROJECT_TONES[id] ?? "filament";
}
