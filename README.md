# studentchat-landing

Marketing page for **StudentChat**, the iMessage bot for students in Norway
(backend: [EliasSlettemark/studentchat.ai](https://github.com/EliasSlettemark/studentchat.ai)).
Norwegian Bokmål, one page, waitlist first.

Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · shadcn/ui · TypeScript · pnpm.
Hero background: asciicn **Glacier lagoon** (WebGL2 glyph renderer, source in
`lib/ascii/` and `components/asciicn/`). Motion: `motion` springs, following the
apple-design skill in `.agents/skills/apple-design/`.

## Run it

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm lint
pnpm build && pnpm start
```

Node 20+ and pnpm 10 (`corepack enable` gives you pnpm).

## Where things live

| What | Where |
| --- | --- |
| Page sections | `app/page.tsx` |
| All copy for the chat threads + FAQ | `lib/content.ts` (curriculum text is real Grep data, see `docs/grep-source.md`) |
| iPhone 18 Pro mockup (HTML/CSS/SVG) | `components/site/iphone.tsx` + "iPhone 18 Pro" block in `app/globals.css` |
| Hero thread playback | `components/site/hero-phone.tsx` |
| Scroll-driven conversation | `components/site/story.tsx` |
| Waitlist form | `components/site/waitlist-form.tsx` |
| Waitlist API (stub) | `app/api/waitlist/route.ts`, schema in `lib/waitlist.ts` |
| Phone number switch | `lib/config.ts` |
| Hero background | `components/site/hero-background.tsx` |
| Screenshots | `docs/screenshots/` |

## The phone number (not public yet)

The number is **never in the code**. It is read from one env var in `lib/config.ts`:

```bash
NEXT_PUBLIC_STUDENTCHAT_NUMBER="+47 xxx xx xxx"
```

While it is empty (the default, see `.env.example`), every call to action is the
waitlist. Set it in `.env.local` or in Vercel → Project → Settings → Environment
Variables and redeploy, and the waitlist forms turn into a "Tekst StudentChat"
button (`sms:` link, opens iMessage).

## The waitlist (stub, stores nothing)

`POST /api/waitlist` with `{ "contact": "<email or Norwegian mobile>" }`

- `200 {"ok":true,"kind":"email"|"phone","stored":false}` for a valid email or a Norwegian
  mobile (`4xxxxxxx` / `9xxxxxxx`, optional `+47`/`0047`, spaces allowed)
- `400 {"ok":false,"error":"…"}` otherwise (message is Norwegian and shown inline)

Nothing is saved yet. To make it real, replace the `TODO(storage)` in
`app/api/waitlist/route.ts`. Suggested: a Postgres (Neon) or Upstash Redis store from
the Vercel Marketplace, one table `waitlist(value text unique, kind text, created_at
timestamptz default now())`. Keep only the contact itself; most users are under 18, so
don't log IPs or user agents, and update the Personvern text on the page if you store
anything else.

```bash
curl -i -X POST localhost:3000/api/waitlist -H 'content-type: application/json' -d '{"contact":"ola@example.no"}'
```

## Hero background and performance

`components/site/hero-background.tsx` places the scene twice in CSS (full frame on
desktop, a 720px window under the copy on phones) and mounts one WebGL canvas for the
current breakpoint. The canvas starts after `load`, on the first pointer/touch/key/scroll
or after ~1.5 s of idle, whichever is first; a CSS gradient in the scene's colours sits
underneath and the canvas fades in over it. DPR is capped at 2 on desktop and 1.5 on
phones, 20 fps on phones.

## Updating the asciicn engine

`lib/ascii/` and `components/asciicn/` are vendored from the shadcn registry, with two
small, marked patches (search for "StudentChat patch"): a `pan` prop on
`GlacierLagoon` that slides the view along the lagoon, and a `maxDpr` prop on
`AsciiShader`. Re-apply them if you reinstall. ESLint's React Compiler rules are
switched off for those folders only (`eslint.config.mjs`):

```bash
rm -rf lib/ascii
npx shadcn@latest add https://asciicn.dev/r/glacier-lagoon.json   # answer "no" to overwriting lib/utils.ts
```

## Type and icons (v3)
- IBM Plex Sans (variable, wdth + wght): display at `font-stretch: 80%` (`font-display` utility), body at 100%. The only preloaded font.
- IBM Plex Mono for labels and the glyph atlas (not preloaded).
- Favicons come from one 8×8 dot grid: `python3 scripts/make-icons.py` writes `app/icon.svg`, `app/favicon.ico` (16/32/48, the 16px frame drawn pixel by pixel) and `app/apple-icon.png`.
