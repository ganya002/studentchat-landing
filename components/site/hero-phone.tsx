"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { HERO_THREAD } from "@/lib/content";

import { IPhone } from "./iphone";
import { MessageList, type Receipt } from "./messages";

type Frame = { shown: number; typing: boolean; receipt: Receipt; at: number };

// The thread plays once, like a real exchange: sent, delivered, read, typing, reply.
const SCRIPT: Frame[] = [
  { at: 500, shown: 1, typing: false, receipt: null },
  { at: 1100, shown: 1, typing: false, receipt: "levert" },
  { at: 1700, shown: 1, typing: false, receipt: "lest" },
  { at: 2000, shown: 1, typing: true, receipt: "lest" },
  { at: 3500, shown: 2, typing: false, receipt: "lest" },
  { at: 4100, shown: 2, typing: true, receipt: "lest" },
  { at: 5000, shown: 3, typing: false, receipt: "lest" },
];
const FINAL = SCRIPT[SCRIPT.length - 1];

const LABEL =
  "iPhone med en iMessage-samtale. Eleven spør: hva må jeg kunne til eksamen i matematikk 1P? StudentChat svarer at 1P har 12 kompetansemål og lister tre av dem fra Udir.";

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
    <IPhone className={className} label={LABEL}>
      <div className="ios-thread">
        <div className="ios-stamp">
          <b>iMessage</b>
          <br />
          I dag 9:41
        </div>
        <MessageList messages={HERO_THREAD.slice(0, frame.shown)} typing={frame.typing} receipt={frame.receipt} />
      </div>
    </IPhone>
  );
}
