/**
 * Every curriculum fact on the page comes from Udir's public Grep API,
 * fetched 2026-11-30 (Bokmål, "nob"). Sources:
 *   https://data.udir.no/kl06/v201906/laereplaner-lk20/MAT08-01  (matematikk 1P)
 *   https://data.udir.no/kl06/v201906/kompetansemaalsett-lk20/KV31 (12 mål)
 *   https://data.udir.no/kl06/v201906/kompetansemaal-lk20/KM324 | KM322 | KM373
 *   https://data.udir.no/kl06/v201906/kjerneelementer-lk20/KE24..KE29
 *   https://data.udir.no/kl06/v201906/fagkoder/MAT1019            (eksamensordning)
 *   https://data.udir.no/kl06/v201906/verb-lk20/VERB16            ("drøfte")
 * See docs/grep-source.md.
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

/**
 * Everything the bot can reach, one row per tool, straight from Elias's repo
 * (src/agents/imessage-agent.ts wires them all in):
 *   Udir Grep   src/tools/grep.ts         5 tools, ids as in the code
 *   Entur       src/mcp/client.ts         remote MCP, tool names from its tools/list (2026-11-30)
 *   MET         src/mcp/client.ts         remote MCP, tool names from its tools/list (2026-11-30)
 *   Påminnelser src/tools/schedules.ts    create_schedule: cron + timezone + prompt, runs in your thread
 *   Hukommelse  imessage-agent.ts         Mastra Memory, observationalMemory, stored in LibSQL
 * Left out on purpose: Entur's poll-departures / poll-trip (live-refresh
 * helpers for the other two) and Composio (src/tools/composio.ts), whose
 * toolkits depend on which accounts are connected, so the page can't name them.
 * The example questions are illustrations of what each tool answers.
 */
/** `ask` is an example question; `null` for a tool the others call for you. */
export type Tool = { id: string; name: string; ask: string | null };
export type ToolGroup = { source: string; tools: Tool[] };

export const TOOL_GROUPS: ToolGroup[] = [
  {
    source: "Udir · læreplaner",
    tools: [
      { id: "hent_laereplan", name: "Læreplaner, kompetansemål, kjerneelementer", ask: "hva må jeg kunne i 1P?" },
      { id: "sok_grep", name: "Søk etter fag og fagkoder", ask: "hva er fagkoden for norsk vg3?" },
      { id: "hent_fag_i_programomraade", name: "Fagene på et utdanningsprogram", ask: "hvilke fag har vg1 IT og medieproduksjon?" },
      { id: "hent_eksamensordning", name: "Eksamensordning for et fag", ask: "kan jeg bli trukket ut til muntlig i 1P?" },
      { id: "forklar_laereplanverb", name: "Hva oppgaveverbene betyr", ask: "hva betyr «gjør rede for»?" },
    ],
  },
  {
    source: "Entur · kollektiv",
    tools: [
      { id: "trip", name: "Reiseforslag fra A til B", ask: "hvordan kommer jeg til skolen før 08.15?" },
      { id: "departures", name: "Avganger i sanntid", ask: "når går neste buss fra Nydalen?" },
      { id: "nearby-stops", name: "Holdeplasser i nærheten", ask: "hvilken holdeplass er nærmest Blindern?" },
      { id: "alerts", name: "Avvik og innstilte avganger", ask: "er det forsinkelser på T-banen nå?" },
      { id: "nearby-mobility", name: "Bysykler og sparkesykler", ask: "er det ledige bysykler i nærheten?" },
      { id: "geocode", name: "Gjør adresser og stedsnavn om til steder", ask: null },
    ],
  },
  {
    source: "MET · vær",
    tools: [
      { id: "forecast", name: "Værmelding ti dager fram", ask: "blir det regn i Bergen i morgen?" },
      { id: "alerts", name: "Farevarsler", ask: "er det farevarsel der jeg bor?" },
    ],
  },
  {
    source: "StudentChat",
    tools: [
      { id: "create_schedule", name: "Påminnelser og faste meldinger", ask: "minn meg på å øve hver søndag kl. 18" },
      { id: "memory", name: "Husker det dere har snakket om", ask: "hva var det jeg sa prøven handlet om?" },
    ],
  },
];

/** Why not just ChatGPT. Each line maps to one thing in the repo. */
export const WHY: { lead: string; rest: string; ref: string }[] = [
  {
    lead: "Den bor i Meldinger.",
    rest: "Du tekster et nummer. Ingen app å laste ned og ingen konto å lage.",
    ref: "iMessage-adapter",
  },
  {
    lead: "Den husker tråden.",
    rest: "Si hvilken linje du går på og når prøven er, så trenger du ikke si det igjen.",
    ref: "Mastra Memory",
  },
  {
    lead: "Den slår opp, i stedet for å huske feil.",
    rest: "Avgangene kommer fra Entur, været fra MET og læreplanene fra Udir, i det øyeblikket du spør.",
    ref: "Entur · MET · Udir",
  },
  {
    lead: "Den kan skrive først.",
    rest: "Be om en påminnelse, så kommer den som en vanlig melding i samme tråd.",
    ref: "create_schedule",
  },
];

/** The real Udir definition of «drøfte» (VERB16), used as the big quote. */
export const DROFTE = {
  ask: "oppgaven sier «drøft». hva vil de egentlig ha?",
  answer:
    "Å drøfte er å belyse en sak ved å trekke fram forskjellige sider av den, og argumentere både for og imot. Drøftingen kan avsluttes med en konklusjon.",
  source: "Udir · verb i LK20",
};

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
