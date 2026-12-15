import { useEffect, useState } from "react";
import { Dithering } from "@paper-design/shaders-react";

type Tone = "filament" | "moss" | "sky" | "rose" | "gold";

const SHAPES = ["sphere", "wave", "swirl", "simplex", "ripple"] as const;

function cssColor(varName: string, fallback: string) {
  if (typeof document === "undefined") return fallback;
  const probe = document.createElement("canvas");
  probe.width = 1;
  probe.height = 1;
  const probeCtx = probe.getContext("2d", { willReadFrequently: true });
  if (!probeCtx) return fallback;
  const raw = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  if (!raw) return fallback;
  try {
    probeCtx.clearRect(0, 0, 1, 1);
    probeCtx.fillStyle = raw;
    probeCtx.fillRect(0, 0, 1, 1);
    const d = probeCtx.getImageData(0, 0, 1, 1).data;
    if (d[3] > 0) return `rgb(${d[0]},${d[1]},${d[2]})`;
  } catch {
    return fallback;
  }
  return fallback;
}

export default function ShaderTile({
  tone = "filament",
  variant = 0,
  label,
}: {
  tone?: Tone;
  variant?: number;
  label?: string;
}) {
  const [colors, setColors] = useState({ back: "", front: "" });
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const read = () => {
      setColors({
        back: cssColor("--color-surface", "#888"),
        front: cssColor(`--color-${tone}`, "#888"),
      });
      setReady(true);
    };
    read();
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
      if (!gl) setFailed(true);
    } catch {
      setFailed(true);
    }
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, [tone]);

  const shape = SHAPES[Math.abs(variant) % SHAPES.length];

  return (
    <span className="relative block size-full overflow-hidden" aria-hidden="true">
      {failed || !ready ? (
        <span
          className="absolute inset-0"
          style={{
            backgroundColor: "var(--color-surface)",
            backgroundImage: `radial-gradient(circle, var(--color-${tone}) 1.1px, transparent 1.3px)`,
            backgroundSize: "5px 5px",
          }}
        />
      ) : (
        <Dithering
          className="absolute inset-0 h-full w-full"
          colorBack={colors.back}
          colorFront={colors.front}
          shape={shape}
          type="4x4"
          size={0.42}
          speed={0}
        />
      )}
      {label && (
        <span className="absolute inset-0 grid place-items-center font-mono text-[0.62rem] lowercase text-ink">
          {label}
        </span>
      )}
    </span>
  );
}
