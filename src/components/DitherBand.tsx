import { useEffect, useState } from "react";
import { Dithering } from "@paper-design/shaders-react";

function cssColor(varName: string, fallback: string) {
  if (typeof document === "undefined") return fallback;
  const probe = document.createElement("canvas");
  probe.width = 1;
  probe.height = 1;
  const ctx = probe.getContext("2d", { willReadFrequently: true });
  if (!ctx) return fallback;
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();
  if (!raw) return fallback;
  try {
    ctx.fillStyle = raw;
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    if (d[3] > 0) return `rgb(${d[0]},${d[1]},${d[2]})`;
  } catch {
    return fallback;
  }
  return fallback;
}

export default function DitherBand() {
  const [colors, setColors] = useState({ back: "", front: "" });
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [speed, setSpeed] = useState(0.1);

  useEffect(() => {
    const read = () => {
      setColors({
        back: cssColor("--color-ground", "#301c2a"),
        front: cssColor("--color-filament", "#d66a4a"),
      });
      setReady(true);
    };
    read();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      setSpeed(0);
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
      if (!gl) setFailed(true);
    } catch {
      setFailed(true);
    }
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  if (failed || !ready) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundColor: "var(--color-ground)",
          backgroundImage:
            "radial-gradient(circle, var(--color-filament) 1.6px, transparent 1.8px)",
          backgroundSize: "7px 7px",
        }}
      />
    );
  }

  return (
    <Dithering
      className="absolute inset-0 h-full w-full"
      fit="cover"
      colorBack={colors.back}
      colorFront={colors.front}
      shape="wave"
      type="8x8"
      pxSize={3}
      size={1.15}
      offsetX={-0.67}
      offsetY={-0.15}
      speed={speed}
    />
  );
}
