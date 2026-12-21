# DayBoard website

The public product website for DayBoard, a product of Arvylin. It is separate from the DayBoard app at
dayboard.dev: it only links to the app and never reads or changes the app, its database or its deployment.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm run test:e2e     # Playwright + axe: pages, links, demos, accessibility at 7 widths, waitlist safety
```

## What's inside

- **Next.js App Router, TypeScript, Tailwind CSS v4, Geist.** Every page is static except the waitlist API and
  the confirm/remove pages.
- **No analytics, no tracking, no cookies of its own.** The only third party is Cloudflare Turnstile, loaded only
  on `/ios-waitlist` when the waitlist is open.
- **Demos** (`components/demos/`) run entirely in the browser with labelled sample data. They make no requests.
- **Screenshots** in `public/screens/` are real captures of the app in guest mode with sample data.
  Android captures go only in Android frames, web captures only in laptop/monitor frames.
- **iPhone screenshots** are not in the repo yet. Add them under `public/screens/ios/` and set the paths in
  `IOS_SCREENS` in `lib/site.ts`; until then the site shows no iPhone screen rather than a made-up one.
- **Site facts** (URLs, contact, company, iOS status) live in `lib/site.ts`.

## The iOS waitlist is off

It stays closed unless `WAITLIST_ENABLED=true` **and** every secret in `.env.example` is set. While closed, the
page says sign-ups open soon and `/api/waitlist` answers 503. In `npm run dev` the page shows a preview form
that sends nothing.

How it works when switched on: server-side Zod validation → Turnstile verified server-side → per-network rate
limit → double opt-in email with a 24-hour link → confirm/remove pages that change nothing until a button is
pressed. Responses never reveal whether an address is already on the list. The database schema is in
`supabase/migrations/` and is **not applied anywhere**; see `docs/LAUNCH_CHECKLIST.md`.

## Docs

- `docs/DESIGN_PROPOSAL.md`: the original proposal.
- `docs/LAUNCH_CHECKLIST.md`: what's needed from the owner, and the deployment plan.
