import { HeroBackground } from "@/components/site/hero-background";
import { HeroPhone } from "@/components/site/hero-phone";
import { Mark, Nav } from "@/components/site/nav";
import { Story } from "@/components/site/story";
import { WaitlistForm } from "@/components/site/waitlist-form";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQ } from "@/lib/content";

const STEPS = [
  {
    title: "Skriv deg på ventelista",
    body: "E-post eller mobilnummer holder. Vi slipper inn noen få om gangen.",
  },
  {
    title: "Få nummeret",
    body: "Når det er din tur, får du nummeret til StudentChat. Lagre det som en kontakt.",
  },
  {
    title: "Tekst som til en venn",
    body: "Rett i Meldinger på iPhone, iPad eller Mac. Ingen app å laste ned.",
  },
];

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        {/* 1. Hero */}
        <section className="p-1.5" aria-labelledby="hero-title">
          <div className="relative isolate overflow-hidden rounded-[20px] border border-white/8 lg:h-[calc(100svh-12px)] lg:min-h-[700px]">
            <HeroBackground />
            <div className="mx-auto grid h-full max-w-[1280px] items-center gap-12 px-5 pt-28 pb-12 sm:px-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-8 lg:px-14 lg:pt-20 lg:pb-8">
              <div className="max-w-[600px]">
                <p className="mb-5 text-[14px] font-medium text-[#d6d6e0]">For elever i Norge · på iMessage</p>
                <h1
                  id="hero-title"
                  className="text-[44px] leading-[0.98] font-semibold tracking-[-0.035em] text-balance sm:text-[60px] lg:text-[66px] xl:text-[76px]"
                >
                  Tekst og få svar rett fra læreplanen.
                </h1>
                <p className="mt-6 max-w-[34rem] text-[18px] leading-[1.5] text-[#d0d0dc] sm:text-[19px] lg:max-w-[29rem] xl:max-w-[34rem]">
                  StudentChat er en iMessage-bot som husker hva dere har snakket om. Spør hva du må kunne til eksamen, hva «drøft» betyr eller når bussen går, og få svar hentet fra Udir, Entur og MET.
                </p>
                <WaitlistForm className="mt-9" />
              </div>
              <div className="flex justify-center lg:justify-end lg:pr-4">
                <HeroPhone className="[--phone-w:min(290px,74vw)] lg:[--phone-w:clamp(250px,calc((100svh-190px)/2.0862),330px)]" />
              </div>
            </div>
          </div>
        </section>

        {/* 2. What it does, as one conversation */}
        <section id="hva" aria-labelledby="hva-title" className="mx-auto max-w-[1180px] scroll-mt-24 px-5 pt-28 sm:px-10 lg:pt-36">
          <h2 id="hva-title" className="max-w-[46rem] text-[36px] leading-[1.02] font-semibold tracking-[-0.03em] text-balance sm:text-[52px]">
            Én samtale. Alt fra kompetansemål til bussen hjem.
          </h2>
          <p className="mt-5 max-w-[36rem] text-[18px] leading-[1.55] text-[#b4b4c2]">
            Du skriver som du vil. StudentChat finner ut hva du spør om, slår opp riktig kilde og svarer kort.
          </p>
          <div className="mt-6 lg:mt-0">
            <Story />
          </div>
        </section>

        {/* 3. Sources */}
        <section aria-label="Kilder" className="mx-auto max-w-[1180px] px-5 py-28 sm:px-10 lg:py-40">
          <p className="text-[26px] leading-[1.2] font-medium tracking-[-0.02em] sm:text-[34px]">
            Hentet rett fra Udir, Entur og MET.
          </p>
          <p className="mt-3 max-w-[40rem] text-[16px] leading-[1.55] text-[#a8a8b6]">
            Læreplaner og eksamensordninger fra Udirs læreplandatabase Grep, reiser fra Entur og vær fra Meteorologisk institutt.
          </p>
        </section>

        {/* 4. How it works */}
        <section id="slik" aria-labelledby="slik-title" className="mx-auto max-w-[1180px] scroll-mt-24 border-t border-white/8 px-5 pt-20 pb-28 sm:px-10 lg:pb-40">
          <h2 id="slik-title" className="text-[36px] leading-[1.02] font-semibold tracking-[-0.03em] sm:text-[52px]">
            Slik funker det
          </h2>
          <ol className="mt-14 grid gap-12 sm:grid-cols-3 sm:gap-10">
            {STEPS.map((s, i) => (
              <li key={s.title} className="border-t border-white/8 pt-6">
                <span className="font-mono text-[12px] text-[#a3a3b0]">{i + 1}/3</span>
                <h3 className="mt-3 text-[22px] leading-[1.2] font-medium tracking-[-0.015em]">{s.title}</h3>
                <p className="mt-3 text-[16px] leading-[1.55] text-[#b4b4c2]">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 5. Privacy + FAQ */}
        <section id="personvern" aria-labelledby="personvern-title" className="mx-auto grid max-w-[1180px] scroll-mt-24 gap-14 px-5 pb-28 sm:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20 lg:pb-40">
          <div>
            <h2 id="personvern-title" className="text-[36px] leading-[1.02] font-semibold tracking-[-0.03em] sm:text-[52px]">
              Personvern
            </h2>
            <div className="mt-6 space-y-4 text-[17px] leading-[1.6] text-[#c4c4d0]">
              <p>Mange av dere er under 18, så vi holder det enkelt.</p>
              <p>For ventelista tar vi bare vare på e-posten eller mobilnummeret du skriver inn, og bare for å si fra når det er din tur.</p>
              <p>Vi selger ingenting til noen.</p>
            </div>
          </div>
          <div>
            <h2 className="sr-only">Spørsmål og svar</h2>
            <Accordion className="border-t border-white/8">
              {FAQ.map((f) => (
                <AccordionItem key={f.q} value={f.q} className="border-b border-white/8">
                  <AccordionTrigger className="press py-5 text-[18px] font-medium tracking-[-0.01em] hover:no-underline focus-visible:ring-0">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-[16px] leading-[1.6] text-[#b4b4c2]">
                    <p>{f.a}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* 6. Final CTA */}
        <section id="venteliste" aria-labelledby="cta-title" className="scroll-mt-24 px-1.5 pb-1.5">
          <div className="rounded-[20px] border border-white/8 bg-[#0c0c24] px-5 py-20 sm:px-10 lg:py-28">
            <div className="mx-auto max-w-[1100px]">
              <h2 id="cta-title" className="max-w-[40rem] text-[36px] leading-[1.02] font-semibold tracking-[-0.03em] text-balance sm:text-[56px]">
                Vil du være med tidlig?
              </h2>
              <p className="mt-5 max-w-[32rem] text-[18px] leading-[1.55] text-[#b4b4c2]">
                Skriv deg på ventelista, så sender vi deg nummeret når det er plass.
              </p>
              <WaitlistForm className="mt-9" />
            </div>
          </div>
        </section>
      </main>
      <footer className="mx-auto flex max-w-[1180px] flex-col gap-3 px-5 py-10 text-[13px] text-[#a3a3b0] sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <span className="flex items-center gap-2 text-foreground">
          <Mark className="size-4" />
          studentchat
        </span>
        <span>Ikke tilknyttet Udir, Entur eller MET.</span>
      </footer>
    </>
  );
}
