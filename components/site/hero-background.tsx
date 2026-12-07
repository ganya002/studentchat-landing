"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { GlacierLagoon } from "@/components/asciicn/glacier-lagoon";

const DESKTOP = "(min-width: 1024px)";

const subscribe = (onChange: () => void) => {
  const mq = window.matchMedia(DESKTOP);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const useIsDesktop = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(DESKTOP).matches,
    () => true,
  );

/**
 * Start the WebGL scene only once the page is settled: after load, on the
 * first sign of a person (pointer, touch, key, scroll) or when the main
 * thread has been idle for a moment, whichever comes first. Creating the
 * context and linking the scene shader is the most expensive thing on the
 * page, so it never competes with the headline, the form or hydration.
 */
function useStartWhenSettled() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let done = false;
    let idle = 0;
    let timer = 0;
    const events = ["pointermove", "pointerdown", "touchstart", "keydown", "wheel", "scroll"] as const;
    const start = () => {
      if (done) return;
      done = true;
      events.forEach((e) => window.removeEventListener(e, start));
      setReady(true);
    };
    const arm = () => {
      events.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }));
      timer = window.setTimeout(() => {
        const ric = window.requestIdleCallback as Window["requestIdleCallback"] | undefined;
        idle = ric ? ric(start, { timeout: 1000 }) : window.setTimeout(start, 0);
      }, 1500);
    };
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });
    return () => {
      done = true;
      window.removeEventListener("load", arm);
      events.forEach((e) => window.removeEventListener(e, start));
      clearTimeout(timer);
      (window.cancelIdleCallback as Window["cancelIdleCallback"] | undefined)?.(idle);
    };
  }, []);
  return ready;
}

/**
 * The glacier lagoon at midnight, behind the hero: dots, truecolor, square
 * 7px cells, Bayer 4 dither, like the asciicn gallery. It pauses offscreen
 * and in hidden tabs and holds the 20 s frame under prefers-reduced-motion
 * (built into AsciiShader). `pan` slides the view so the sun and the big
 * iceberg sit in the open gap between the headline and the phone.
 */
/**
 * The glacier lagoon at midnight: dots, truecolor, square 7px cells, Bayer 4
 * dither, like the asciicn gallery. It pauses offscreen and in hidden tabs
 * and holds the 20 s frame under prefers-reduced-motion (built into
 * AsciiShader). `pan` slides the view so the sun and the big iceberg sit in
 * the open gap between the headline and the phone.
 *
 * Two placements, one canvas: on desktop it fills the hero frame; on a phone
 * it is a 720px window that starts under the copy (the empty upper sky fades
 * in behind the end of the copy) with the sun and iceberg above the phone.
 * Both are positioned in CSS, so nothing moves after hydration.
 */
export function HeroScene({ variant }: { variant: "desktop" | "mobile" }) {
  const ready = useStartWhenSettled();
  const desktop = useIsDesktop();
  const mine = variant === "desktop" ? desktop : !desktop;

  return (
    <div
      aria-hidden
      className={
        variant === "desktop"
          ? "absolute inset-0 -z-10 overflow-hidden max-lg:hidden"
          : "absolute -inset-x-5 -top-[150px] -z-10 h-[720px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,#000_30%)] sm:-inset-x-10 lg:hidden"
      }
    >
      <Fallback desktop={variant === "desktop"} />
      {ready && mine ? (
        <GlacierLagoon
          charset="dots"
          colorMode="truecolor"
          square
          cell={7}
          dither="bayer4"
          stillTime={20}
          speed={0.8}
          fps={desktop ? 24 : 20}
          maxDpr={desktop ? 2 : 1.5}
          pan={desktop ? -0.35 : -0.2}
          fallback={null}
          className="absolute inset-0"
        />
      ) : null}
    </div>
  );
}

/**
 * What shows before the first frame (and without WebGL): the scene's own
 * night paper, the rose band on the horizon and the sun's glow, roughly where
 * the dots will draw them, so the canvas cross-fades in without a jump.
 */
function Fallback({ desktop }: { desktop: boolean }) {
  const sun = desktop ? "28% 54%" : "30% 58%";
  return (
    <div
      className="absolute inset-0"
      style={{
        background: [
          `radial-gradient(ellipse 9% 7% at ${sun}, rgb(255 240 210 / 0.55), transparent 70%)`,
          `radial-gradient(ellipse 38% 12% at ${sun}, rgb(219 128 120 / 0.28), transparent 75%)`,
          "linear-gradient(to bottom, #0b0c22 0%, #15143a 38%, #3a2848 54%, #4a3050 57.5%, #111530 58.5%, #0b0d22 100%)",
        ].join(","),
      }}
    />
  );
}
