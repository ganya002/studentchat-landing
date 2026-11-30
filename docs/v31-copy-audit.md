# v3.1 copy audit against Wikipedia:Signs of AI writing

Every visible string, the meta tags and the chat mock were checked. Strings that aren't listed passed
(tool names, example questions, the Udir quote, the nav, form errors, the footer).

| Where | Before (v3) | After (v3.1) | AI sign fixed |
|---|---|---|---|
| Hero h1 | Skole, buss og vær i én tråd. | Spør om læreplanen / eller når bussen går | Rule of three + «én X» slogan symmetry. Now two concrete things, uneven lines, no punctuation |
| Meta title | StudentChat · skole, buss og vær på iMessage | StudentChat · en iMessage-bot for elever | Rule of three, slogan |
| Meta description | … Spør om kompetansemål, eksamen, bussen eller været, og få svar hentet fra Udir, Entur og MET. | En iMessage-bot for elever i Norge. Den henter læreplaner fra Udir og avganger fra Entur, og sjekker været hos MET. | Four-item list + three-item list in one sentence; verbs now vary |
| Chat mock, bot | 1P har 12 kompetansemål. Tre du bør kunne godt: + 3 bullets | 1P har 12 kompetansemål. To av dem handler om prosent og funksjoner. + 2 bullets | Colon reveal, rule of three, «du bør kunne godt» was an unsourced judgement |
| Chat mock, follow-up | Vil du ha øvingsoppgaver på ett av dem? | Skal jeg lage noen oppgaver på prosent? | Generic offer, now specific |
| Index row | Læreplaner, kompetansemål, kjerneelementer | Læreplaner og kompetansemål | Rule of three |
| Index row | Gjør adresser og stedsnavn om til steder | Finner adresser og stedsnavn | Stiff, translated-sounding |
| Index row (geocode) | Brukes av de andre, du merker det ikke. | Brukes i bakgrunnen når du søker etter reiser. | Vague, now says when |
| Why #1 | Den bor i Meldinger. / Du tekster et nummer. Ingen app å laste ned og ingen konto å lage. | Den ligger i Meldinger. / Du lagrer nummeret og tekster. Ikke noe å laste ned. | «ingen X og ingen Y» parallelism; four leads all started «Den …» (same rhythm) |
| Why #2 | Den husker tråden. / Si hvilken linje du går på og når prøven er, så trenger du ikke si det igjen. | Du slipper å gjenta deg. / Har du sagt at du går vg2 og har tyskprøve fredag, så vet den det neste gang du spør. | Identical lead rhythm; abstract, now a real example |
| Why #3 | Den slår opp, i stedet for å huske feil. / Avgangene kommer fra Entur, været fra MET og læreplanene fra Udir, i det øyeblikket du spør. | Bussavgangene er fra i dag. / Den spør Entur hver gang du spør den. Værmeldingen hentes fra MET og læreplanene fra Udir. | «Y rather than X» negative parallelism; three-part list with identical clauses |
| Why #4 | Be om en påminnelse, så kommer den som en vanlig melding i samme tråd. | Be den minne deg på å øve hver søndag kl. 18, så dukker det opp en melding i samme tråd. | Generic, now a real example |
| Steps | Slik kommer du i gang + 3 numbered steps (… iPhone, iPad eller Mac.) | Kom i gang / Skriv deg på lista. Når det blir plass, sender vi deg nummeret, og så er det bare å tekste. | Tidy numbered triad, inline list of three devices (now only in the FAQ) |
| FAQ: pris | Det er gratis å starte. Hva som eventuelt skal koste penger senere, er ikke bestemt ennå. | Gratis å starte. Om noe skal koste penger senere, har vi ikke bestemt. | Hedge stacking («eventuelt … ennå»), passive |
| FAQ: venteliste | Vi slipper inn noen få om gangen mens vi bygger. Når det er din tur, får du nummeret du skal tekste. | Nummeret tåler bare noen få brukere om gangen akkurat nå. Vi slipper inn flere etter hvert og sender deg nummeret når det er din tur. | Vague reason («mens vi bygger»), now the real one (number cap) |
| FAQ: iPhone | Ja, foreløpig. StudentChat går gjennom iMessage, så du trenger en iPhone, iPad eller Mac. | Ja, eller en iPad eller Mac. Den går gjennom iMessage. | Over-explained, three-item list |
| FAQ: linje | Det er laget for alle elever i Norge. Udirs database har læreplanene for alle LK20-fag, så du kan spørre om dine. | Ja, hvis faget har en LK20-læreplan. Den slår opp i Udirs læreplandatabase, og der ligger alle. | Promotional opener, doesn't answer the question first |
| FAQ: kilder | Læreplaner, kompetansemål, kjerneelementer, eksamensordninger og oppgaveverb hentes fra … Reiser fra Entur, vær fra MET. Er du i tvil, gjelder alltid det læreren din sier. | Skolefag slås opp i Udirs læreplandatabase Grep. Reiser kommer fra Entur og vær fra Meteorologisk institutt. Resten svarer språkmodellen selv, og den kan ta feil. | Five-item list, clipped fragments, canned hedging closer; now says plainly that the model can be wrong |
| Personvern | For ventelista lagrer vi bare e-posten eller nummeret ditt, og bare for å si fra når det er din tur. Vi selger ingenting til noen. | (changed in the storage commit, see below) | «bare … og bare» repetition, tidy closer |
| CTA | Vil du være med tidlig? | Vil du teste den først? | Stock CTA phrasing |
| Form success | Takk! Du er på lista. | Takk, du står på lista. | Exclamation |

Checked and clean: em dashes (none on the page), title case (all headings are sentence case), curly quotes
(Norwegian «» only), bold in prose (none), AI vocabulary (sømløs, kraftig, enkel, smart, revolusjonerende,
«ta … til neste nivå»: none).
