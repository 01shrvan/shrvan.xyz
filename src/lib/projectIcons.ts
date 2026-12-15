export type ShaderKind =
  | "metaballs"
  | "voronoi"
  | "simplex-noise"
  | "swirl"
  | "grain-gradient"
  | "dithering";

export const PROJECT_GLYPHS: Record<string, string> = {
  weft: "paper-plane",
  parchi: "spiral-notebook",
  whirligig: "spiral",
  "align-network": "circle-ring",
  packdaddy: "torn-masking-tape",
  bagdaddy: "game-coin-stack",
  gitwise: "dotted-trail",
  journally: "yellow-pencil",
};

export const PROJECT_SHADERS: Record<string, ShaderKind> = {
  weft: "simplex-noise",
  parchi: "grain-gradient",
  whirligig: "swirl",
  "align-network": "voronoi",
  packdaddy: "metaballs",
  bagdaddy: "dithering",
  gitwise: "grain-gradient",
  journally: "voronoi",
};

export const PROJECT_TONES: Record<
  string,
  "filament" | "moss" | "sky" | "rose" | "gold"
> = {
  parchi: "moss",
  bagdaddy: "gold",
  packdaddy: "sky",
  journally: "rose",
  "align-network": "rose",
  gitwise: "sky",
  weft: "filament",
  whirligig: "gold",
};

export function projectGlyph(id: string) {
  return PROJECT_GLYPHS[id] ?? "asterisk";
}

export function projectShader(id: string): ShaderKind {
  return PROJECT_SHADERS[id] ?? "dithering";
}

export function projectTone(id: string) {
  return PROJECT_TONES[id] ?? "filament";
}
