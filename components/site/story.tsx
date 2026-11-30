"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

import { CHAPTERS, type Message } from "@/lib/content";

import { IPhone } from "./iphone";
import { ARRIVE, MessageList } from "./messages";

const FLAT: Message[] = CHAPTERS.flatMap((c) => c.messages);
const ENDS = CHAPTERS.map((_, i) => CHAPTERS.slice(0, i + 1).reduce((n, c) => n + c.messages.length, 0));

const LABEL =
  "iPhone med en lengre iMessage-samtale med StudentChat: kjerneelementer i 1P, eksamensordning, hva drøfte betyr ifølge Udir, en påminnelse om innlevering torsdag kl. 18, og neste buss hjem med værmelding.";

/**
 * One long conversation that grows as you read. Scrolling never moves the
 * phone or hijacks the page; each chapter that reaches the middle of the
 * viewport just lets the next messages arrive.
 */
export function Story() {
  const reduce = useReducedMotion();
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(-1);
  const [reached, setReached] = useState(-1);
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const i = Number((entry.target as HTMLElement).dataset.index);
          setActive(i);
          setReached((r) => Math.max(r, i));
        }
      },
      { rootMargin: "-40% 0px -40% 0px" },
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const target = reached < 0 ? 0 : ENDS[reached];

  // Step the thread toward the target one message at a time, with a typing
  // indicator before every reply. Reduced motion skips straight there.
  useEffect(() => {
    if (shown >= target) return;
    if (reduce) {
      const id = requestAnimationFrame(() => {
        setTyping(false);
        setShown(target);
      });
      return () => cancelAnimationFrame(id);
    }
    const next = FLAT[shown];
    if (next.from === "them" && !typing) {
      const id = window.setTimeout(() => setTyping(true), 280);
      return () => clearTimeout(id);
    }
    const id = window.setTimeout(
      () => {
        setTyping(false);
        setShown((s) => s + 1);
      },
      next.from === "them" ? 950 : 220,
    );
    return () => clearTimeout(id);
  }, [shown, target, typing, reduce]);

  const visible = useMemo(() => FLAT.slice(0, shown), [shown]);

  return (
    <div className="relative grid gap-x-16 lg:grid-cols-[minmax(0,1fr)_auto]">
      <ol className="flex flex-col lg:pb-[22vh]">
        {CHAPTERS.map((c, i) => (
          <li
            key={c.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-index={i}
            className="flex flex-col justify-center py-14 lg:min-h-[78vh] lg:py-0"
          >
            <div
              className={`max-w-[30rem] transition-opacity duration-500 ${
                active === i || active === -1 ? "lg:opacity-100" : "lg:opacity-45"
              }`}
            >
              {c.example ? (
                <p className="mb-3 font-mono text-[11px] text-[#a3a3b0]">Eksempel</p>
              ) : null}
              <h3 className="text-[28px] leading-[1.1] font-medium tracking-[-0.02em] text-balance sm:text-[34px]">
                {c.title}
              </h3>
              <p className="mt-4 text-[17px] leading-[1.55] text-[#b4b4c2]">{c.body}</p>
            </div>
            <InlineChat messages={c.messages} reduce={!!reduce} />
          </li>
        ))}
      </ol>
      <div className="hidden lg:block">
        <div className="sticky top-[calc(50svh-var(--story-h)/2)] [--story-h:calc(var(--story-w)*2.0862)] [--story-w:clamp(280px,calc((100svh-120px)/2.0862),320px)]">
          <IPhone label={LABEL} className="[--phone-w:var(--story-w)]">
            <div className="ios-thread">
              <MessageList messages={visible} typing={typing} />
            </div>
          </IPhone>
        </div>
      </div>
    </div>
  );
}

/** On a phone there is no room for a sticky phone, so each chapter carries its own bubbles. */
function InlineChat({ messages, reduce }: { messages: Message[]; reduce: boolean }) {
  return (
    <div
      className="ios-font mt-8 rounded-[28px] bg-black px-3.5 py-4 text-[15px] leading-[1.3] tracking-[-0.01em] ring-1 ring-white/8 [--pt:0.88px] lg:hidden"
    >
      {messages.map((m, i) => {
        const next = messages[i + 1];
        const prev = messages[i - 1];
        return (
          <motion.div
            key={m.id}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={reduce ? { duration: 0.2 } : { ...ARRIVE, delay: i * 0.35 }}
            style={{ transformOrigin: m.from === "me" ? "100% 100%" : "0% 100%" }}
            className={`ios-row ${m.from === "me" ? "ios-row--me" : ""} ${prev && prev.from !== m.from ? "ios-row--gap" : ""}`}
          >
            <div className={`ios-bubble ios-bubble--${m.from} ${!next || next.from !== m.from ? "ios-bubble--tail" : ""}`}>
              {m.text}
              {m.source ? <span className="ios-src">{m.source}</span> : null}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
