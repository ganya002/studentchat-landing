# v3 copy audit: every claim and where it comes from

Repo = github.com/EliasSlettemark/studentchat.ai (clone in /workspace/studentchat-review).

| Copy on the page | Source |
|---|---|
| Hero «Skole, buss og vær i én tråd.» | Udir tools `src/tools/grep.ts`, Entur + MET MCP `src/mcp/client.ts`, one iMessage thread with memory `src/agents/imessage-agent.ts` |
| Hero chat: 1P has 12 kompetansemål, three quoted | Udir Grep MAT08-01 / KV31 (docs/grep-source.md) |
| Index, Udir rows (5) | `src/tools/grep.ts`: sok_grep, hent_fag_i_programomraade, hent_laereplan, hent_eksamensordning, forklar_laereplanverb |
| Index, Entur rows (6) | Entur journey-planner MCP tools/list, 2026-11-30: trip, departures, nearby-stops, alerts, nearby-mobility, geocode (poll-* left out, they're refresh helpers) |
| Index, MET rows (2) | MET MCP tools/list, 2026-11-30: forecast, alerts |
| «Påminnelser og faste meldinger» | `src/tools/schedules.ts` create_schedule (cron + timezone + prompt, runs in the user's thread). Example is weekly because cron recurs. |
| «Husker det dere har snakket om» | Mastra Memory with observationalMemory, LibSQL storage (`imessage-agent.ts`, `src/index.ts`) |
| Example questions in the index | Illustrations of what each tool answers, not logs |
| «drøfte» quote | Udir VERB16, verbatim |
| Why: «Den bor i Meldinger … ingen konto» | Photon iMessage adapter; you just text a number |
| Why: «Den husker tråden» | Mastra Memory |
| Why: «Den slår opp …» | Entur/MET MCP + Udir Grep tools |
| Why: «Den kan skrive først» | create_schedule runs the prompt and posts in the same thread |
| Steps, «noen få om gangen», venteliste | Gabby: number capped at 10 users, waitlist for now |
| iPhone, iPad eller Mac | iMessage only |
| «alle elever i Norge», «gratis å starte» (FAQ) | Gabby's brief |
| Personvern line | Waitlist stub stores nothing yet (app/api/waitlist/route.ts TODO(storage)); copy describes the intended use |

Not on the page on purpose:
- Composio (`src/tools/composio.ts`): toolkits depend on connected accounts, so nothing specific can be named. If timeplan/kalender runs through it, tell me which toolkit and I'll add a row.
- The model name (openai/gpt-4.1).
