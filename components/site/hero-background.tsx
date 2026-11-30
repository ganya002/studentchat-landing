"use client";

import { useEffect, useState } from "react";

import { GlacierLagoon } from "@/components/asciicn/glacier-lagoon";

/** Same flat sky-and-lagoon gradient the scene shows before its first frame. */
const FALLBACK =
  "linear-gradient(to bottom, #0f1130 0%, #1c1a3c 40%, #6e3f5c 52%, #c9876a 57%, #2a2340 58.5%, #0d1022 100%)";

/**
 * The glacier lagoon at midnight, behind the hero. Dots, truecolor, square
 * cells of 7px and a Bayer 4 dither, exactly like the asciicn gallery. It
 * pauses offscreen and in hidden tabs, and holds the frame at 20 s under
 * prefers-reduced-motion (both built into AsciiShader).
 *
 * Creating a WebGL2 context and linking the scene shader is the most
 * expensive thing on the page, so it waits until the headline and form have
 * painted and the main thread is idle. Until then the scene's own fallback
 * gradient sits behind the hero, and the canvas fades in over it.
 */
export function HeroBackground() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const start = () => setReady(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 300);
    return () => clearTimeout(id);
  }, []);

  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-[#0a0b1c]">
      <div className="absolute inset-y-0 right-0 left-0 lg:left-[-40%] xl:left-[-56%]">
        {ready ? (
          <GlacierLagoon
            charset="dots"
            colorMode="truecolor"
            square
            cell={7}
            dither="bayer4"
            stillTime={20}
            speed={0.8}
            fallback={<Fallback />}
            className="absolute inset-0"
          />
        ) : (
          <Fallback />
        )}
      </div>
      {/* Clears the sky behind the headline and lifts the phone off the water. */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_23%_52%,rgb(5_5_26/0.9)_0%,rgb(5_5_26/0.8)_50%,rgb(5_5_26/0.35)_80%,transparent_100%)] max-lg:bg-[linear-gradient(180deg,rgb(5_5_26/0.88)_0%,rgb(5_5_26/0.72)_50%,rgb(5_5_26/0.15)_80%,transparent_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#05051a]/70 to-transparent" />
    </div>
  );
}

function Fallback() {
  return <div className="absolute inset-0 opacity-40" style={{ background: FALLBACK }} />;
}
