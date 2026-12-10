# Olivy

**Your AI marketing partner.** Olivy learns your brand from a URL, works out what
will land, drafts the week, and only publishes what you approve.

This repo is a high-fidelity product demo of that experience, built for video and
investor walkthroughs.

**Live demo: [olivydemo.vercel.app](https://olivydemo.vercel.app)**

![Welcome](docs/screenshots/01-welcome.png)

## The flow

Paste a site, pick the posts that feel like you, and Olivy hands back a drafted week.
The demo brand is Perféro, a fragrance house.

| 1. Paste your brand | 2. Olivy reads the site |
| --- | --- |
| ![URL](docs/screenshots/02-url.png) | ![Generating](docs/screenshots/03-generating.png) |

**3. Match.** Five Bumble-style rounds of two options each: reels, stills, emails and
captions. Every pick teaches Olivy your taste.

| Reels | Emails |
| --- | --- |
| ![Match reels](docs/screenshots/04-match-round-1.png) | ![Match emails](docs/screenshots/04-match-round-3.png) |

**4. First post.** A composed reel built from the picks, ready for Instagram and TikTok.

![First post](docs/screenshots/05-first-post.png)

**5. Connect.** Optional connectors, so Olivy can publish, reply and report.

![Connect](docs/screenshots/06-connect.png)

**6. Hub.** The week, already drafted. Handled-for-you ticker, filters by channel, and a
command bar to tell Olivy what to do.

![Hub](docs/screenshots/07-hub.png)

**7. Calendar, Brief, Settings.** Scheduled queue, a weekly brief on what worked, and
connector, brain and autopilot controls.

![Calendar](docs/screenshots/08-calendar.png)
![Brief](docs/screenshots/09-notifications.png)
![Settings](docs/screenshots/10-settings.png)

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 19 + TypeScript 6 |
| Build | Vite 8 (`tsc -b && vite build`) |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`), Instrument Serif / DM Sans / Inter via Google Fonts |
| Motion | Framer Motion (screen transitions, orb, cursor) |
| Icons | lucide-react, simple-icons (brand marks) |
| Routing | Tiny hash router in `src/App.tsx`, no router dependency |
| Optional backend | Express 5 + `@google/genai` (Gemini captions, image generation) |
| Tooling | ESLint 10, tsx, puppeteer-core + sharp for screenshots |

## Architecture

```
src/
  App.tsx            Hash router + shared state (site, picks)
  screens/           Welcome, Url, Generating, Match, FirstPost, Connect,
                     Hub, Calendar, Notifications (Brief), Settings
  components/        OlivyChat command bar, OlivyOrb, OlivyCursor, ContentCard,
                     NewsletterMail, ChannelLogo, NavBar, ...
  lib/               brand.ts, demo.ts, lumina.ts (hardcoded demo data),
                     schedule.ts, store.ts, api.ts (backend client)
server/
  index.ts           Express API: /api/health, /api/analyze, /api/onboard
  gemini.ts          Site analysis, A/B round generation, image generation
public/brand/        Demo brand photography and logos
scripts/
  shot.mjs           Single-screen headless screenshot helper
  flow-shots.mjs     Captures the whole flow into docs/screenshots
```

The demo is **frontend-first**. All numbers, posts and events in the default flow are
hardcoded, so it runs with no network and no API key. The Express server is an
optional layer that swaps the hardcoded brand for one analysed live from a real URL.
Vite proxies `/api` and `/generated` to it in development.

## Hosting

- **Frontend:** deployed to **Vercel** at [olivydemo.vercel.app](https://olivydemo.vercel.app)
  as a static Vite build (`npm run build`, output in `dist/`). No `vercel.json` is
  needed, since Vercel detects Vite.
- **Backend:** not deployed. The Express server runs locally only, so the live site
  runs the hardcoded demo flow.
- **Source:** [github.com/urja14kohli/olivydemo](https://github.com/urja14kohli/olivydemo)

## Running it locally

```bash
npm install
npm run dev        # web on :5173 and API on :3001
```

For the live-generation backend, copy `.env.example` to `.env` and set
`GEMINI_API_KEY`. Without a key the hardcoded flow still works.

Best viewed at 1440 x 900.

## Presenting it

Number keys jump to a screen (they are ignored while a text field has focus):

| Key | Screen |
| --- | --- |
| `1` to `0` | welcome, url, generating, match, first, connect, hub, calendar, notifs, settings |

Screens are also addressable by hash, such as `/#hub` or `/#calendar`.

## Regenerating the screenshots

With the dev server running on port 5180 (`npx vite --port 5180`) and Google Chrome
installed:

```bash
node scripts/flow-shots.mjs     # whole flow, 1440x900 @2x, into docs/screenshots
node scripts/shot.mjs hub 2 "" "/#hub"   # one screen, into /tmp/olivy-shots
```
