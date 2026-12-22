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

- **Next.js App Router, TypeScript, Tailwind CSS v4, Geist.** Every page is static except `/waitlist`, the
  unsubscribe page and the two waitlist API routes.
- **No analytics, no tracking, no cookies of its own.**
- **Demos** (`components/demos/`) run entirely in the browser with labelled sample data. They make no requests.
- **Screenshots** in `public/screens/` are real captures of the app in guest mode with sample data.
  Android captures go only in Android frames, web captures only in laptop/monitor frames.
- **iPhone screenshots** are not in the repo yet. Add them under `public/screens/ios/` and set the paths in
  `IOS_SCREENS` in `lib/site.ts`; until then the site shows no iPhone screen rather than a made-up one.
- **Site facts** (URLs, contact, company, iOS status) live in `lib/site.ts`.

## The iOS waitlist (`/waitlist`)

Single opt-in, stored in Resend. No database.

- **Sign-up** (`app/api/waitlist/route.ts`): same-origin check → per-network rate limit → Zod validation →
  honeypot and too-fast check → Turnstile, if its keys are set → per-address limit → `lib/waitlist/resend.tsx`.
- **Storage**: each person is a Resend contact in the "iOS waitlist" segment (`RESEND_WAITLIST_SEGMENT_ID`).
  The contact's created date is when they joined. Existing members get the same reply and no second email;
  someone who unsubscribed and joins again is resubscribed.
- **Welcome email**: `emails/waitlist-welcome.tsx` (React Email), from `WAITLIST_FROM_EMAIL`, with an
  idempotency key so a retry can't send twice. If sending fails, the new contact is removed and the person is asked
  to try again.
- **Unsubscribe**: signed links (`WAITLIST_SIGNING_SECRET`) to `/waitlist/unsubscribe`, which changes nothing until
  the button is pressed, plus one-click unsubscribe from mail apps (`List-Unsubscribe-Post`). It sets the contact to
  unsubscribed, which Resend broadcasts respect.
- **Beta or launch:** each person must choose. Their answer is saved as the `wants_beta` property ("yes"/"no"), and
  people who said yes are also added to the "iOS beta testers" segment (`RESEND_BETA_SEGMENT_ID`).
- **Announcements:** send Resend broadcasts from the Resend dashboard, with `{{{RESEND_UNSUBSCRIBE_URL}}}` in the
  footer: the TestFlight invite to "iOS beta testers", the App Store launch to "iOS waitlist" (everyone).

It's closed unless `WAITLIST_ENABLED=true` and the Resend values are set; until then `/api/waitlist` answers 503. In
`npm run dev`, a closed waitlist shows a preview form that sends nothing. The test suite always runs it closed.

Running it locally against Resend: copy `.env.example` to `.env.local` and fill it in. Use Resend's test
addresses (`delivered@resend.dev`, `bounced@resend.dev`) rather than made-up ones.

## Docs

- `docs/DESIGN_PROPOSAL.md`: the original proposal.
- `docs/LAUNCH_CHECKLIST.md`: what's needed from the owner, and the deployment plan.
