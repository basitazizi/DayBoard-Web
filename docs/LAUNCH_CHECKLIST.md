# Launch checklist and deployment plan

The site deploys from this branch to the Vercel project `dayboard-web` at getdayboard.app. No DNS, database, app or iOS project has been changed.

## 1. Needed from the owner before launch

| # | Item | Where it's used | Current value |
|---|------|-----------------|---------------|
| 1 | Google Play URL | `PLAY_URL` | **Confirmed** by the owner (the share link's `pcampaignid` parameter is left off) |
| 2 | Website domain | `NEXT_PUBLIC_SITE_URL` | **Confirmed**: `https://getdayboard.app`. dayboard.dev stays the app |
| 3 | Who runs DayBoard | Terms, Privacy | **Confirmed**: Arvylin is the name of an independent developer, not a registered company, with no trademark. The site never calls it a company. Update `COMPANY.registered` in `lib/site.ts` if that changes |
| 4 | Country whose laws govern the Terms | `COMPANY.country` | **Confirmed**: the United States. Optionally add your state (for example "the United States and the State of …") |
| 5 | Data practices | home, Privacy & Security, Privacy | **Confirmed**: no ads, no data-sharing or data-selling agreements, data only on the device or in Supabase |
| 6 | Price | Terms, FAQ, Privacy | **Confirmed**: free with no subscription today; optional paid features possible later. The Terms say users will be told clearly before any charge |
| 7 | Support email | `CONTACT_EMAIL` | the address already public on dayboard.dev/privacy and the Play listing |
| 8 | Third-party terms and privacy links | `lib/third-parties.ts` | Added. Anthropic's links were checked; **click through the others once** (Supabase, Resend, Vercel, Cloudflare, Google, Apple, Instructure): they couldn't be opened from the build environment |
| 9 | Final legal read-through | legal pages | the "Draft for review" note comes off when `LEGAL_REVIEWED = true` in `lib/site.ts` |
| 10 | iPhone screenshots (below) | `IOS_SCREENS` | none yet |
| 11 | Email service for the waitlist | `lib/waitlist/resend.tsx` | **Done**: Resend, from ios-waitlist@getdayboard.app. Listed in the Privacy Policy |
| 12 | Turnstile for the waitlist (optional) | `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | not set. Create a new widget for getdayboard.app in Cloudflare and add both keys in Vercel to switch it on |

### iPhone screenshots

Simulator, iPhone 16 Pro, dark appearance, sample data only (never a real account). Set the status bar first:

```bash
xcrun simctl status_bar booted override --time 9:41 --batteryLevel 100 --cellularBars 4
```

1. Today tab with a full sample day (`today`, used in the hero, /ios and /waitlist)
2. Smart Scan review screen after scanning a timetable (`smartScan`)
3. Lock Screen with a Live Activity (`lockScreen`)
4. Home Screen with the Today widgets (`homeWidgets`)

Export at full resolution (1206 × 2622) as PNG; convert to WebP and place in `public/screens/ios/`.

## 2. The waitlist

Live. Settings are Vercel environment variables on `dayboard-web` (Production and Preview): `WAITLIST_ENABLED`,
`RESEND_API_KEY` (Sensitive, a full-access key named "DayBoard Website (Vercel)"), `RESEND_WAITLIST_SEGMENT_ID`,
`WAITLIST_FROM_EMAIL`, `WAITLIST_SIGNING_SECRET` (Sensitive) and `NEXT_PUBLIC_SITE_URL`.

- **See who's signed up:** Resend → Audience → Segments → "iOS waitlist". The created date is when they joined.
- **Announce TestFlight:** Resend → Broadcasts → new broadcast to the **"iOS beta testers"** segment (only people who asked to test).
- **Announce the App Store launch:** Resend → Broadcasts → new broadcast to the **"iOS waitlist"** segment (everyone),
  from `DayBoard <ios-waitlist@getdayboard.app>`, with `{{{RESEND_UNSUBSCRIBE_URL}}}` in the footer. Send yourself a test first.
- **Delete someone on request:** remove the contact in Resend.
- **Pause sign-ups:** set `WAITLIST_ENABLED` to `false` and redeploy.
- **Free plan limits** (Resend): 100 emails a day, 3,000 a month, 1,000 contacts. Broadcasts count towards the emails.

## 3. Deployment plan (needs your go-ahead at each step)

1. **Vercel project:** `dayboard-web`, separate from the project that serves dayboard.dev, with the domain getdayboard.app.
2. **Deploys:** pushes to `claude/beautiful-galileo-4ff7jz` build and go live on getdayboard.app.
3. **After launch:** run Lighthouse and `npm run test:e2e` against the live URL; submit the sitemap in Google Search Console.

Rollback: in Vercel, promote the previous deployment. The app at dayboard.dev is unaffected throughout.

## 4. Results at the time of writing

- `npm run build`: passes; every page except the waitlist API and the confirm/remove pages is static.
- `npm run test:e2e`: 146 passed. Includes axe (WCAG 2.0, 2.1 and 2.2 A/AA rules) on all 16 pages at 320, 375, 390, 430, 768, 1024 and 1440 px, with no sideways scrolling at any width.
- Lighthouse (local production build, simulated mobile and desktop): Performance 98–100, Accessibility 100, Best Practices 100, SEO 100; CLS 0; mobile LCP 0.8–2.2 s.
