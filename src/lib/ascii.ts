const RAMP = " .:-=+*#%@";

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2(x: number, y: number, seed: number) {
  const s = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return s - Math.floor(s);
}

function valueNoise(x: number, y: number, seed: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, seed);
  const b = hash2(xi + 1, yi, seed);
  const c = hash2(xi, yi + 1, seed);
  const d = hash2(xi + 1, yi + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(x: number, y: number, seed: number) {
  return (
    valueNoise(x, y, seed) * 0.55 +
    valueNoise(x * 2.03 + 11.7, y * 2.03 + 5.3, seed + 1) * 0.3 +
    valueNoise(x * 4.1 + 3.1, y * 4.1 + 9.2, seed + 2) * 0.15
  );
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const pick = (v: number) => RAMP[Math.round(clamp01(v) * (RAMP.length - 1))];

function makeHeroAscii() {
  const w = 92;
  const h = 23;
  const cx = w * 0.66;
  const cy = h * 0.38;
  const rx = 12.5;
  const ry = 6.2;
  const tilt = -0.32;
  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);
  const lines: string[] = [];

  for (let y = 0; y < h; y++) {
    let line = "";
    for (let x = 0; x < w; x++) {
      const dx = (x - cx) / rx;
      const dy = (y - cy) / ry;
      const d2 = dx * dx + dy * dy;
      const n = fbm(x * 0.16, y * 0.16, 7);
      const n2 = fbm(x * 0.05 + 20, y * 0.05, 19);

      const hill = h * 0.76 + Math.sin(x * 0.09) * 1.6 + Math.sin(x * 0.23 + 2) * 0.9 + n2 * 2.2;
      const below = y - hill;

      let ch = " ";
      if (d2 < 1) {
        const edge = Math.sqrt(d2);
        const glow = Math.pow(Math.max(0, 1 - edge), 1.4);
        const jitter = (hash2(x, y, 61) - 0.5) * 0.26;
        const light = clamp01(0.22 + glow * 0.78 - dx * 0.16 - dy * 0.1 + (n - 0.5) * 0.07 + jitter);
        ch = pick(0.1 + light * 0.82);
        if (edge > 0.92) ch = n > 0.55 ? "+" : ".";
      } else {
        const xr = (x - cx) * cosT - (y - cy) * sinT;
        const yr = (x - cx) * sinT + (y - cy) * cosT;
        const ring = Math.abs(Math.pow(xr / (rx * 1.92), 2) + Math.pow(yr / (ry * 1.92), 2) - 1);
        const front = yr > -ry * 0.2;
        if (ring < 0.045 && front && n > 0.28) {
          ch = n > 0.78 ? "*" : "+";
        }
      }

      if (ch === " " && below >= 0) {
        const depth = clamp01(below / Math.max(1, h - hill));
        const fill = hash2(x, y, 53);
        if (fill < 0.16 + depth * 0.4) {
          ch = pick(0.08 + depth * 0.3 + (n - 0.5) * 0.12);
          if (below < 0.8) ch = n > 0.5 ? ":" : ".";
        }
      }

      if (ch === " " && y < hill - 1) {
        const star = hash2(x, y, 41);
        const density = 0.016 + Math.max(0, (1 - x / w)) * 0.016;
        if (star > 1 - density) ch = star > 0.996 ? "+" : ".";
        else if (star > 0.99) ch = ":";
      }

      line += ch;
    }
    lines.push(line.replace(/\s+$/, ""));
  }
  return lines.join("\n");
}

function makeFooterAscii() {
  const w = 112;
  const h = 17;
  const lines: string[] = [];
  const sx = w * 0.8;
  const sy = 3.1;
  const sr = 2.4;

  for (let y = 0; y < h; y++) {
    let line = "";
    for (let x = 0; x < w; x++) {
      const n = fbm(x * 0.08, y * 0.08, 23);
      const ridge =
        Math.sin(x * 0.055) * 2.1 +
        Math.sin(x * 0.13 + 1.7) * 1.3 +
        Math.abs(Math.sin(x * 0.021 + 0.6)) * 3.4 +
        n * 1.8;
      const surface = h * 0.52 + ridge;
      const dx = (x - sx) / (sr * 1.7);
      const dy = (y - sy) / sr;
      const inSun = dx * dx + dy * dy < 1;
      const nearSun = Math.abs(Math.sqrt(dx * dx + dy * dy) - 1.35) < 0.22;

      let ch = " ";
      if (inSun) {
        ch = pick(0.72 - Math.abs(dx) * 0.2 - Math.abs(dy) * 0.16 + (n - 0.5) * 0.12);
      } else if (nearSun && n > 0.3) {
        ch = n > 0.82 ? "*" : "+";
      } else if (y >= surface) {
        const depth = clamp01((y - surface) / Math.max(1, h - surface));
        const fill = hash2(x, y, 71);
        if (fill < 0.22 + depth * 0.42) {
          ch = pick(0.08 + depth * 0.34 + (n - 0.5) * 0.14);
          if (y - surface < 0.9) ch = n > 0.46 ? ":" : ".";
        }
      } else {
        const star = hash2(x, y, 97);
        if (star > 0.982) ch = star > 0.997 ? "*" : ".";
      }
      line += ch;
    }
    lines.push(line.replace(/\s+$/, ""));
  }
  return lines.join("\n");
}

export const heroAscii = makeHeroAscii();
export const footerAscii = makeFooterAscii();
export const asciiRule = "+---+---+---+---+---+---+---+---+---+---+---+";
