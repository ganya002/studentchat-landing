"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { HERO_THREAD } from "@/lib/content";

import { IPhone } from "./iphone";
import { MessageList, type Receipt } from "./messages";

type Frame = { shown: number; typing: boolean; receipt: Receipt; at: number };

// The bot writes first, then the student replies, then a short confirmation.
const SCRIPT: Frame[] = [
  { at: 400, shown: 0, typing: true, receipt: null },
  { at: 2400, shown: 1, typing: false, receipt: null },
  { at: 3800, shown: 2, typing: false, receipt: null },
  { at: 4300, shown: 2, typing: false, receipt: "levert" },
  { at: 4900, shown: 2, typing: false, receipt: "lest" },
  { at: 5200, shown: 2, typing: true, receipt: "lest" },
  { at: 6600, shown: 3, typing: false, receipt: "lest" },
];
const FINAL = SCRIPT[SCRIPT.length - 1];

const LABEL =
  "iPhone med en iMessage-samtale. Klokken er 7:02. StudentChat skriver først: god morgen, du sa du har tysk og matte i dag, dra hjemmefra 07.47 for å rekke trikk 12 fra Torshov 07.48, fremme ved skolen 08.02, klart og kaldt. Eleven svarer: takk, minn meg på tyskprøven fredag. StudentChat bekrefter at påminnelsen er satt.";

export function HeroPhone({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const [frame, setFrame] = useState<Omit<Frame, "at">>({ shown: 0, typing: false, receipt: null });

  useEffect(() => {
    if (reduce) {
      const id = requestAnimationFrame(() => setFrame(FINAL));
      return () => cancelAnimationFrame(id);
    }
    const timers = SCRIPT.map((f) => window.setTimeout(() => setFrame(f), f.at));
    return () => timers.forEach(clearTimeout);
  }, [reduce]);

  return (
    <IPhone className={className} label={LABEL} time="7:02">
      <div className="ios-thread">
        <div className="ios-stamp">
          <b>iMessage</b>
          <br />
          I dag 07:02
        </div>
        <MessageList messages={HERO_THREAD.slice(0, frame.shown)} typing={frame.typing} receipt={frame.receipt} />
      </div>
    </IPhone>
  );
}
