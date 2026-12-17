import { execSync } from "node:child_process";
import { mkdirSync, unlinkSync } from "node:fs";
import { resolve } from "node:path";
import sharp from "sharp";

const base = process.env.OG_BASE ?? "http://localhost:4550";

mkdirSync(resolve("public/og"), { recursive: true });
const run = (cmd) => execSync(cmd, { stdio: "inherit" });

run("pnpm dlx playwright-cli open --browser=chrome");
run("pnpm dlx playwright-cli resize 1200 630");
run(`pnpm dlx playwright-cli goto ${base}/og`);
const png = resolve("public/og/home.png");
run(`pnpm dlx playwright-cli screenshot --filename="${png}"`);
await sharp(png)
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(png.replace(/\.png$/, ".jpg"));
unlinkSync(png);
console.log("wrote home.jpg");
