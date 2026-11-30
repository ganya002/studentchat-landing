"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import type { Message } from "@/lib/content";

/** A soft, critically damped arrival: no overshoot (apple-design §4). */
export const ARRIVE = { type: "spring", bounce: 0, duration: 0.45 } as const;

export type Receipt = "levert" | "lest" | null;

export function MessageList({
  messages,
  typing = false,
  receipt = null,
}: {
  messages: Message[];
  typing?: boolean;
  receipt?: Receipt;
}) {
  const reduce = useReducedMotion();
  const enter = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.2 } }
    : {
        initial: { opacity: 0, y: 14, scale: 0.97 },
        animate: { opacity: 1, y: 0, scale: 1 },
        transition: ARRIVE,
      };
  const lastMe = messages.findLastIndex((m) => m.from === "me");

  return (
    <div className="ios-thread__inner">
      <AnimatePresence initial={false} mode="popLayout">
        {messages.map((m, i) => {
          const next = messages[i + 1];
          const prev = messages[i - 1];
          const tail = !next || next.from !== m.from || (typing && i === messages.length - 1 && m.from === "them");
          return (
            <motion.div
              key={m.id}
              layout={reduce ? false : "position"}
              {...enter}
              style={{ transformOrigin: m.from === "me" ? "100% 100%" : "0% 100%" }}
              className={`ios-row ${m.from === "me" ? "ios-row--me" : ""} ${prev && prev.from !== m.from ? "ios-row--gap" : ""}`}
            >
              <div className="flex flex-col" style={{ maxWidth: "100%", alignItems: m.from === "me" ? "flex-end" : "flex-start" }}>
                <div className={`ios-bubble ios-bubble--${m.from} ${tail ? "ios-bubble--tail" : ""}`}>
                  {m.text}
                  {m.source ? <span className="ios-src">{m.source}</span> : null}
                </div>
                {i === lastMe && receipt && !messages.slice(i + 1).some((x) => x.from === "them") ? (
                  <motion.span
                    key={receipt}
                    className="ios-receipt"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {receipt === "levert" ? "Levert" : "Lest"}
                  </motion.span>
                ) : null}
              </div>
            </motion.div>
          );
        })}
        {typing ? (
          <motion.div
            key="typing"
            layout={reduce ? false : "position"}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={ARRIVE}
            style={{ transformOrigin: "0% 100%" }}
            className={`ios-row ${messages.at(-1)?.from === "me" ? "ios-row--gap" : ""}`}
          >
            <div className="ios-bubble ios-bubble--them ios-bubble--tail ios-typing" aria-label="StudentChat skriver">
              <span />
              <span />
              <span />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
