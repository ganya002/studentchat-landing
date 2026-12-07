# Copy claims: every claim and where it comes from (v3.1)

Repo = github.com/EliasSlettemark/studentchat.ai (clone in /workspace/studentchat-review).

| Copy on the page | Source |
|---|---|
| Hero «Spør om det du trenger til skolen» | Udir tools `src/tools/grep.ts` (school). Buses and weather are on the page below, not in this line, so it does not say «alt». |
| Meta description (Udir, Entur, MET) | same files |
| Hero chat, morning briefing: «Du sa du har tysk og matte i dag» | Memory, not a timetable tool. The student told it earlier; there is no timetable in the repo (`imessage-agent.ts` Mastra Memory). |
| Hero chat, trip: leave 07.47, trikk 12 from Torshov 07.48, at Elvebakken 08.02 | Entur Journey Planner v3, Tue 2026-12-08, from Vogts gate 46, Oslo to Elvebakken vgs. See docs/v33-trip.md. |
| Hero chat, weather: «Klart og kaldt, et par minus. Ingen nedbør.» | MET locationforecast 2.0 for Elvebakken (59.919, 10.753), updated 2026-12-07, forecast for 2026-12-08. |
| Hero chat, reminder «tyskprøven fredag» | `create_schedule` (`src/tools/schedules.ts`); the bot can write first, which is also how the 07.02 briefing arrives. |
| Index, Udir rows (5) | `src/tools/grep.ts`: sok_grep, hent_fag_i_programomraade, hent_laereplan, hent_eksamensordning, forklar_laereplanverb |
| Index, Entur rows (6) | Entur journey-planner MCP tools/list, 2026-11-30: trip, departures, nearby-stops, alerts, nearby-mobility, geocode (poll-* left out, they're refresh helpers) |
| Index, MET rows (2) | MET MCP tools/list, 2026-11-30: forecast, alerts |
| «Påminnelser og faste meldinger» | `src/tools/schedules.ts` create_schedule (cron + timezone + prompt, runs in the user's thread). Example is weekly because cron recurs. |
| «Husker det dere har snakket om» | Mastra Memory with observationalMemory, LibSQL storage (`imessage-agent.ts`, `src/index.ts`) |
| Example questions in the index | Illustrations of what each tool answers, not logs |
| «drøfte» quote | Udir VERB16, verbatim |
| Why: «Den ligger i Meldinger … Ikke noe å laste ned» | Photon iMessage adapter; you just text a number |
| Why: «Du slipper å gjenta deg» (vg2/tyskprøve is an example) | Mastra Memory |
| Why: «Bussavgangene er fra i dag … spør Entur hver gang» | Entur departures is realtime; MET/Udir tools are called per question |
| Why: «Den kan skrive først» | create_schedule runs the prompt and posts in the same thread |
| Kom i gang, FAQ «Nummeret tåler bare noen få brukere» | Gabby: number capped at 10 users, waitlist for now |
| iPhone, iPad eller Mac (FAQ) | iMessage only |
| FAQ «Resten svarer språkmodellen selv, og den kan ta feil» | `imessage-agent.ts` model openai/gpt-4.1 answers anything no tool covers |
| FAQ «alle LK20-læreplaner ligger der» | Udir Grep has every LK20 læreplan |
| «alle elever i Norge», «gratis å starte» (FAQ) | Gabby's brief |
| Personvern: «Vi lagrer e-posten eller nummeret … og når du skrev deg på. Ikke IP-adresse …» | lib/waitlist-store.ts stores kind, contact, createdAt only; route.ts logs no contact; rate limiter keeps a salted IP hash in memory only |

Not on the page on purpose:
- Composio (`src/tools/composio.ts`): toolkits depend on connected accounts, so nothing specific can be named. If timeplan/kalender runs through it, tell me which toolkit and I'll add a row.
- The model name (openai/gpt-4.1).
