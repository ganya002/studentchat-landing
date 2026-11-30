/**
 * Every curriculum fact on the page comes from Udir's public Grep API,
 * fetched 2026-11-30 (Bokmål, "nob"). Sources:
 *   https://data.udir.no/kl06/v201906/laereplaner-lk20/MAT08-01  (matematikk 1P)
 *   https://data.udir.no/kl06/v201906/kompetansemaalsett-lk20/KV31 (12 mål)
 *   https://data.udir.no/kl06/v201906/kompetansemaal-lk20/KM324 | KM322 | KM373
 *   https://data.udir.no/kl06/v201906/kjerneelementer-lk20/KE24..KE29
 *   https://data.udir.no/kl06/v201906/fagkoder/MAT1019            (eksamensordning)
 *   https://data.udir.no/kl06/v201906/verb-lk20/VERB16            ("drøfte")
 * See docs/grep-source.md. The bus and weather replies are clearly marked
 * examples: they show the shape of an Entur/MET answer, not live data.
 */

export type Message = {
  id: string;
  from: "me" | "them";
  text: string;
  /** Small grey source line under a reply. */
  source?: string;
};

export const HERO_THREAD: Message[] = [
  { id: "h1", from: "me", text: "hva må jeg kunne til eksamen i matematikk 1P?" },
  {
    id: "h2",
    from: "them",
    text:
      "1P har 12 kompetansemål. Tre du bør kunne godt:\n\n" +
      "• bruke prosent, prosentpoeng, promille og vekstfaktor i utregninger og presentere og begrunne løsninger\n" +
      "• tolke og bruke funksjoner i matematisk modellering og problemløsing\n" +
      "• tolke og regne med rotuttrykk, potenser og tall på standardform",
    source: "Udir · MAT08-01",
  },
  { id: "h3", from: "them", text: "Vil du ha øvingsoppgaver på ett av dem?" },
];

export type Chapter = {
  id: string;
  title: string;
  body: string;
  messages: Message[];
  example?: boolean;
};

export const CHAPTERS: Chapter[] = [
  {
    id: "laereplan",
    title: "Læreplanen, ikke en gjetning",
    body:
      "Spør hva et fag handler om, og få kjerneelementer og kompetansemål slik de står i LK20. StudentChat slår dem opp hos Udir hver gang.",
    messages: [
      { id: "c1a", from: "me", text: "hvilke kjerneelementer har 1P?" },
      {
        id: "c1b",
        from: "them",
        text:
          "Seks:\n• Utforsking og problemløsing\n• Modellering og anvendelser\n• Resonnering og argumentasjon\n• Representasjon og kommunikasjon\n• Abstraksjon og generalisering\n• Matematiske kunnskapsområder",
        source: "Udir · MAT08-01",
      },
    ],
  },
  {
    id: "eksamen",
    title: "Hvordan eksamen faktisk foregår",
    body:
      "Skriftlig eller muntlig, trekkfag eller obligatorisk. Svaret kommer fra eksamensordningen for fagkoden din.",
    messages: [
      { id: "c2a", from: "me", text: "blir det eksamen i 1P da?" },
      {
        id: "c2b",
        from: "them",
        text:
          "Kanskje. For elever er 1P et trekkfag, så du kan bli trukket ut til skriftlig og/eller muntlig-praktisk eksamen.",
        source: "Udir · MAT1019",
      },
    ],
  },
  {
    id: "drofte",
    title: "Hva «drøft» betyr",
    body:
      "Oppgaveverbene har en offisiell betydning. Spør, så får du Udirs forklaring og hva den betyr for teksten din.",
    messages: [
      { id: "c3a", from: "me", text: "oppgaven sier «drøft». hva vil de egentlig ha?" },
      {
        id: "c3b",
        from: "them",
        text:
          "Udir: «Å drøfte er å belyse en sak ved å trekke fram forskjellige sider av den, og argumentere både for og imot. Drøftingen kan avsluttes med en konklusjon.»",
        source: "Udir · verb i LK20",
      },
      { id: "c3c", from: "them", text: "Så: for, imot, og gjerne en konklusjon til slutt." },
    ],
  },
  {
    id: "paaminnelse",
    title: "Påminnelser som kommer på melding",
    body: "Si når, så sender den deg en melding. Ingen ny app, ingen kalender å sette opp.",
    messages: [
      { id: "c4a", from: "me", text: "minn meg på innlevering torsdag kl 18" },
      { id: "c4b", from: "them", text: "Den er satt. Du får en melding fra meg torsdag kl. 18.00." },
    ],
  },
  {
    id: "hjem",
    title: "Hjem, og om du trenger paraply",
    body:
      "Den husker hvor du skal, sjekker avgangene hos Entur og været hos MET, og svarer i én melding.",
    example: true,
    messages: [
      { id: "c5a", from: "me", text: "når går neste buss hjem? trenger jeg paraply?" },
      {
        id: "c5b",
        from: "them",
        text: "Neste buss hjem går om 7 min, og du er fremme 16.04. MET melder regn fra rundt kl. 16, så ta den med.",
        source: "Entur · MET",
      },
    ],
  },
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: "Hva koster det?",
    a: "Det er gratis å starte. Hva som eventuelt skal koste penger senere, er ikke bestemt ennå.",
  },
  {
    q: "Hvorfor venteliste?",
    a: "Vi slipper inn noen få om gangen mens vi bygger. Når det er din tur, får du nummeret du skal tekste.",
  },
  {
    q: "Trenger jeg iPhone?",
    a: "Ja, foreløpig. StudentChat går gjennom iMessage, så du trenger en iPhone, iPad eller Mac.",
  },
  {
    q: "Funker det for min linje?",
    a: "Det er laget for alle elever i Norge. Udirs database har læreplanene for alle LK20-fag, så du kan spørre om dine.",
  },
  {
    q: "Hvor kommer svarene fra?",
    a: "Læreplaner, kompetansemål, kjerneelementer, eksamensordninger og oppgaveverb hentes fra Udirs læreplandatabase (Grep). Reiser fra Entur, vær fra MET. Er du i tvil, gjelder alltid det læreren din sier.",
  },
];
