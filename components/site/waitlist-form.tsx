"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState, type FormEvent } from "react";

import { textHref } from "@/lib/config";
import { waitlistSchema } from "@/lib/waitlist";

type State =
  | { status: "idle" }
  | { status: "sending" }
  | { status: "done" }
  | { status: "error"; message: string };

export function WaitlistForm({ id, className }: { id?: string; className?: string }) {
  const inputId = useId();
  const noteId = useId();
  const reduce = useReducedMotion();
  const [state, setState] = useState<State>({ status: "idle" });

  // When the number goes public, the waitlist turns into a plain "text us" link.
  if (textHref) {
    return (
      <div className={className}>
        <a
          href={textHref}
          className="press inline-flex h-12 items-center rounded-full bg-primary px-6 text-[15px] font-medium text-primary-foreground hover:bg-[#ffc266]"
        >
          Tekst StudentChat
        </a>
      </div>
    );
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const contact = String(form.get("contact") ?? "");
    const website = String(form.get("website") ?? "");
    const local = waitlistSchema.safeParse({ contact });
    if (!local.success) {
      setState({ status: "error", message: local.error.issues[0]?.message ?? "Prøv igjen." });
      return;
    }
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ contact, website }),
      });
      const data: { ok: boolean; error?: string } = await res.json();
      if (!res.ok || !data.ok) {
        setState({ status: "error", message: data.error ?? "Noe gikk galt. Prøv igjen." });
        return;
      }
      setState({ status: "done" });
    } catch {
      setState({ status: "error", message: "Fikk ikke kontakt. Sjekk nettet og prøv igjen." });
    }
  }

  const fade = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: 6 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -4 },
      };

  return (
    <div id={id} className={`min-h-[136px] sm:min-h-[78px] ${className ?? ""}`}>
      <AnimatePresence mode="wait" initial={false}>
        {state.status === "done" ? (
          <motion.p
            key="done"
            {...fade}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            role="status"
            className="flex h-12 items-center text-[17px] font-medium text-foreground"
          >
            Takk, du står på lista.
          </motion.p>
        ) : (
          <motion.form
            key="form"
            {...fade}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            onSubmit={onSubmit}
            noValidate
            className="w-full"
          >
            {/* Honeypot: hidden from people and screen readers, bots tend to fill it in. */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <label htmlFor={inputId} className="sr-only">
              E-post eller mobilnummer
            </label>
            <div className="flex w-full max-w-[460px] flex-col gap-2 sm:flex-row sm:rounded-full sm:bg-black/88 sm:p-1.5 sm:ring-1 sm:ring-white/12 sm:focus-within:ring-white/25">
              <input
                id={inputId}
                name="contact"
                type="text"
                inputMode="email"
                autoComplete="email"
                placeholder="E-post eller mobilnummer"
                aria-invalid={state.status === "error"}
                aria-describedby={noteId}
                onChange={() => state.status === "error" && setState({ status: "idle" })}
                className="h-12 w-full min-w-0 rounded-full sm:flex-1 bg-black/88 px-5 text-[16px] text-foreground ring-1 ring-white/12 placeholder:text-[#a3a3b0] focus:outline-none focus-visible:outline-none sm:h-11 sm:bg-transparent sm:px-4 sm:ring-0"
              />
              <button
                type="submit"
                disabled={state.status === "sending"}
                className="press h-12 shrink-0 rounded-full bg-primary px-5 text-[15px] font-medium text-primary-foreground hover:bg-[#ffc266] disabled:opacity-70 sm:h-11"
              >
                {state.status === "sending" ? "Sender…" : "Skriv deg på ventelista"}
              </button>
            </div>
            <p id={noteId} aria-live="polite" className="mt-3 min-h-5 text-[13px] leading-5">
              {state.status === "error" ? (
                <span className="text-[#ffb0a3]">{state.message}</span>
              ) : null}
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
