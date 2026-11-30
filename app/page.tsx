import { HeroScene } from "@/components/site/hero-background";
import { HeroPhone } from "@/components/site/hero-phone";
import { Nav, Wordmark } from "@/components/site/nav";
import { WaitlistForm } from "@/components/site/waitlist-form";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { DROFTE, FAQ, TOOL_GROUPS, WHY } from "@/lib/content";

const STEPS = [
  "Skriv deg på ventelista.",
  "Når det er din tur, får du nummeret.",
  "Tekst det fra iPhone, iPad eller Mac.",
];

/** Condensed Plex for display: same family as the body, narrower and tighter. */
const display = "font-display font-semibold tracking-[-0.03em]";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        {/* 1. Hero: headline up in the sky, form low on the left, the phone bleeding off the bottom. */}
        <section className="p-1.5" aria-labelledby="hero-title">
          <div
            data-hero-frame
            className="relative isolate overflow-hidden rounded-[20px] border border-white/8 bg-[#0a0b1c] lg:h-[calc(100svh-12px)] lg:min-h-[700px]"
          >
            <HeroScene variant="desktop" />
            <div className="relative px-5 pt-28 sm:px-10 lg:h-full lg:px-14 lg:pt-0">
              <h1
                id="hero-title"
                className={`${display} hero-halo text-[60px] leading-[0.92] sm:text-[84px] lg:absolute lg:top-[12%] lg:left-14 lg:text-[clamp(80px,8.8vw,144px)]`}
              >
                Skole, buss og vær <br className="max-lg:hidden" />
                i&nbsp;én&nbsp;tråd.
              </h1>
              <WaitlistForm className="mt-8 lg:absolute lg:bottom-14 lg:left-[calc(3.5rem+6vw)] lg:mt-0 lg:w-[460px]" />
              <div className="relative flex justify-center max-lg:pt-[400px] lg:absolute lg:right-[6vw] lg:-bottom-[9%] lg:block">
                <HeroScene variant="mobile" />
                <HeroPhone className="[--phone-w:min(270px,70vw)] lg:[--phone-w:clamp(230px,calc((100svh-200px)/2.0862),300px)]" />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Everything it can reach: an index, not cards. */}
        <section id="hva" aria-labelledby="hva-title" className="mx-auto max-w-[1280px] scroll-mt-24 px-5 pt-28 sm:px-10 lg:px-14 lg:pt-40">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <h2 id="hva-title" className={`${display} text-[44px] leading-[0.92] sm:text-[64px] lg:col-span-4 lg:sticky lg:top-28 lg:self-start`}>
              Dette kan den slå opp
            </h2>
            <div className="lg:col-span-8">
              {TOOL_GROUPS.map((g) => (
                <div key={g.source} className="mb-14 last:mb-0">
                  <h3 className="border-b border-white/14 pb-3 font-mono text-[13px] tracking-[0.02em] text-[#c8c8d4]">{g.source}</h3>
                  <ul>
                    {g.tools.map((t) => (
                      <li
                        key={g.source + t.id}
                        className="grid gap-1 border-b border-white/8 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-6"
                      >
                        <span className="text-[18px] leading-[1.35] font-medium tracking-[-0.01em]">{t.name}</span>
                        <span className={`text-[16px] leading-[1.45] ${t.ask ? "text-[#b4b4c2]" : "text-[#a3a3b0]"}`}>
                          {t.ask ? <>«{t.ask}»</> : "Brukes av de andre, du merker det ikke."}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. One real answer, set big. */}
        <section aria-label="Et eksempel" className="px-5 pt-32 sm:px-10 lg:px-14 lg:pt-48">
          <p className="mx-auto max-w-[1280px] font-mono text-[15px] text-[#c8c8d4] sm:text-[17px]">{DROFTE.ask}</p>
          <blockquote className="mx-auto mt-8 max-w-[1280px]">
            <p className={`${display} text-[34px] leading-[1.02] text-balance sm:text-[56px] lg:text-[80px]`}>«{DROFTE.answer}»</p>
            <footer className="mt-8 font-mono text-[13px] text-[#a3a3b0] lg:ml-[calc(100%/3)]">{DROFTE.source}</footer>
          </blockquote>
        </section>

        {/* 4. Why not just ChatGPT: split, the question on the right, answers run down the left. */}
        <section id="hvorfor" aria-labelledby="hvorfor-title" className="mx-auto scroll-mt-24 max-w-[1280px] px-5 pt-32 sm:px-10 lg:px-14 lg:pt-48">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <h2 id="hvorfor-title" className={`${display} text-[44px] leading-[0.92] sm:text-[64px] lg:order-2 lg:col-span-4 lg:col-start-9`}>
              Hvorfor ikke bare ChatGPT?
            </h2>
            <dl className="lg:order-1 lg:col-span-7">
              {WHY.map((w) => (
                <div key={w.lead} className="border-t border-white/10 py-7 first:border-t-0 first:pt-0 lg:first:pt-2">
                  <dt className="text-[24px] leading-[1.15] font-medium tracking-[-0.015em] sm:text-[28px]">{w.lead}</dt>
                  <dd className="mt-2 max-w-[34rem] text-[17px] leading-[1.55] text-[#b4b4c2]">{w.rest}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 5. Steps + privacy + FAQ, one band. */}
        <section id="personvern" aria-labelledby="slik-title" className="mx-auto mt-32 max-w-[1280px] scroll-mt-24 border-t border-white/8 px-5 pt-16 pb-28 sm:px-10 lg:mt-48 lg:px-14 lg:pb-40">
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <h2 id="slik-title" className="font-mono text-[13px] text-[#c8c8d4]">Slik kommer du i gang</h2>
              <ol className="mt-6 space-y-3 text-[20px] leading-[1.35] tracking-[-0.01em]">
                {STEPS.map((s, i) => (
                  <li key={s} className="flex gap-4">
                    <span className="font-mono text-[14px] leading-[28px] text-[#a3a3b0]">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
              <h2 className="mt-16 font-mono text-[13px] text-[#c8c8d4]">Personvern</h2>
              <p className="mt-6 max-w-[26rem] text-[17px] leading-[1.6] text-[#c4c4d0]">
                For ventelista lagrer vi bare e-posten eller nummeret ditt, og bare for å si fra når det er din tur. Vi selger ingenting til noen.
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <h2 className="sr-only">Spørsmål og svar</h2>
              <Accordion className="border-t border-white/8">
                {FAQ.map((f) => (
                  <AccordionItem key={f.q} value={f.q} className="border-b border-white/8">
                    <AccordionTrigger className="press py-5 text-[19px] font-medium tracking-[-0.01em] hover:no-underline focus-visible:ring-0">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 text-[16px] leading-[1.6] text-[#b4b4c2]">
                      <p>{f.a}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* 6. Final CTA: headline left, form pushed right. */}
        <section id="venteliste" aria-labelledby="cta-title" className="scroll-mt-24 px-1.5 pb-1.5">
          <div className="rounded-[20px] border border-white/8 bg-[#0c0c24] px-5 py-20 sm:px-10 lg:px-14 lg:py-28">
            <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
              <h2 id="cta-title" className={`${display} text-[48px] leading-[0.9] sm:text-[72px] lg:col-span-6`}>
                Vil du være med tidlig?
              </h2>
              <WaitlistForm className="lg:col-span-5 lg:col-start-8" />
            </div>
          </div>
        </section>
      </main>
      <footer className="mx-auto flex max-w-[1280px] flex-col gap-3 px-5 py-10 text-[13px] text-[#a3a3b0] sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-14">
        <Wordmark className="text-[15px] text-foreground" />
        <span>Ikke tilknyttet Udir, Entur eller MET.</span>
      </footer>
    </>
  );
}
