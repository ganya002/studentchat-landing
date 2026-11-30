# Where the curriculum text on the page comes from

All fetched from Udir's public Grep API on 2026-11-30, Bokmål (`nob`) where available.
No API key is needed for this volume (Grep rate-limits anonymous use to ~100 requests/min).

| On the page | Grep source | Value |
| --- | --- | --- |
| "1P har 12 kompetansemål" | `kompetansemaalsett-lk20/KV31` (Kompetansemål og vurdering matematikk 1P), from `laereplaner-lk20/MAT08-01` | 12 goals |
| prosent-målet | `kompetansemaal-lk20/KM324` | bruke prosent, prosentpoeng, promille og vekstfaktor i utregninger og presentere og begrunne løsninger |
| funksjons-målet | `kompetansemaal-lk20/KM322` | tolke og bruke funksjoner i matematisk modellering og problemløsing |
| rotuttrykk-målet | `kompetansemaal-lk20/KM373` | tolke og regne med rotuttrykk, potenser og tall på standardform |
| Six kjerneelementer | `kjerneelementer-lk20/KE24` … `KE29` | Utforsking og problemløsing · Modellering og anvendelser · Resonnering og argumentasjon · Representasjon og kommunikasjon · Abstraksjon og generalisering · Matematiske kunnskapsområder |
| Eksamen i 1P | `fagkoder/MAT1019` (Matematikk 1P), `vurderingsordning`, elev | eksamensordning "Skriftlig og/eller muntlig-praktisk", trekkordning "Trekkfag" |
| «drøfte» | `verb-lk20/VERB16` | Å drøfte er å belyse en sak ved å trekke fram forskjellige sider av den, og argumentere både for og imot. Drøftingen kan avsluttes med en konklusjon. … |

Base URL: `https://data.udir.no/kl06/v201906/`.

Note: the course people call "matematikk 1P" is læreplan **MAT08-01** (MAT09-01 is 1T).

The bus/weather reply in the last chapter is marked "Eksempel" on the page: it shows
the shape of an Entur + MET answer, not live data. The reminder reply mirrors what the
bot's `create_schedule` tool does (a scheduled message back in the same thread).
