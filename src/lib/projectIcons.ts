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

export function projectGlyph(id: string) {
  return PROJECT_GLYPHS[id] ?? "asterisk";
}
