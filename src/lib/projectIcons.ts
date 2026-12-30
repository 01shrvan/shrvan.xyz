export const PROJECT_GLYPHS: Record<string, string> = {
  jinx: "stacked-cats",
  weft: "paper-plane",
  parchi: "spiral-notebook",
  whirligig: "spiral",
  queuejump: "snail",
  "blast-radius": "lightning-bolt",
  sift: "tiny-paperclip",
  packdaddy: "torn-masking-tape",
  bagdaddy: "game-coin-stack",
  gitwise: "dotted-trail",
};

export function projectGlyph(id: string) {
  return PROJECT_GLYPHS[id] ?? "asterisk";
}
