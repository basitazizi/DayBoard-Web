# Launch checklist and deployment plan

Nothing in this repository has been deployed. No DNS, database, app or iOS project has been changed.

## 1. Needed from the owner before launch

| # | Item | Where it's used | Current value |
|---|------|-----------------|---------------|
| 1 | Confirm the Google Play URL | `PLAY_URL` in `lib/site.ts` | `https://play.google.com/store/apps/details?id=dev.dayboard.app` (from the Android project's app id; not checked against the live listing) |
| 2 | Final website domain | `NEXT_PUBLIC_SITE_URL` | placeholder `https://www.dayboard.dev`. dayboard.dev itself is the app and must stay as it is |
| 3 | Arvylin's registered legal name and country | Terms (`COMPANY.legalName`, `COMPANY.country`) | blank: the Terms show "[to be confirmed before launch]" |
| 4 | Support email | `CONTACT_EMAIL` | the address already public on dayboard.dev/privacy and the Play listing |
| 5 | Legal review of Privacy Policy, Terms, Cookies, Data deletion | `app/privacy`, `app/terms`, … | drafts; they show a "Draft for review" note until `LEGAL_REVIEWED = true` |
| 6 | Confirm "free, no ads, no selling, no cross-app tracking" | home, Privacy & Security | taken from the current dayboard.dev privacy policy |
| 7 | iPhone screenshots (below) | `IOS_SCREENS` | none yet |
| 8 | Email provider for the waitlist | `lib/waitlist/services.ts` | written for Resend; any provider with an HTTPS API works |

### iPhone screenshots

Simulator, iPhone 16 Pro, dark appearance, sample data only (never a real account). Set the status bar first:

```bash
xcrun simctl status_bar booted override --time 9:41 --batteryLevel 100 --cellularBars 4
```

1. Today tab with a full sample day (`today`, used in the hero, /ios and /ios-waitlist)
2. Smart Scan review screen after scanning a timetable (`smartScan`)
3. Lock Screen with a Live Activity (`lockScreen`)
4. Home Screen with the Today widgets (`homeWidgets`)

Export at full resolution (1206 × 2622) as PNG; convert to WebP and place in `public/screens/ios/`.

## 2. Turning on the waitlist (only after approval)

1. Create a **new, separate** Supabase project just for the waitlist. Do not use the app's project.
2. Apply `supabase/migrations/20261221000000_ios_waitlist.sql` to that project.
3. In Supabase, check the Security Advisor shows no issues and that the `waitlist` schema is not exposed in the Data API settings.
4. Create a Cloudflare Turnstile widget for the final domain.
5. Verify a sending domain with the email provider.
6. Set the environment variables from `.env.example` in Vercel (Production only). Secrets are server-only: never prefix them with `NEXT_PUBLIC_`.
7. Set `WAITLIST_ENABLED=true` and redeploy.
8. Test with your own address: join, confirm, join again (same reply), remove.

For later announcement emails, each recipient's remove link is
`/ios-waitlist/remove?token=<first 43 chars of HMAC-SHA256(WAITLIST_HASH_SECRET, "remove:" + email)>`.

## 3. Deployment plan (needs your go-ahead at each step)

1. **Vercel project.** Import this repository as a **new** Vercel project. It must not be the project that serves dayboard.dev.
2. **Preview.** Every push gets a preview URL. Review it there first.
3. **Domain.** Add the chosen domain (for example `www.dayboard.dev`) to the new project. If it's a subdomain of
   dayboard.dev, this needs one new DNS record (a CNAME for `www`). The existing records for dayboard.dev are not touched.
4. **Production.** Promote once the checklist above is done.
5. **After launch.** Run Lighthouse and `npm run test:e2e` against the live URL; submit the sitemap in Google Search Console.

Rollback: remove the domain from the new Vercel project. The app at dayboard.dev is unaffected throughout.

## 4. Results at the time of writing

- `npm run build`: passes; every page except the waitlist API and the confirm/remove pages is static.
- `npm run test:e2e`: 142 passed. Includes axe (WCAG 2.0, 2.1 and 2.2 A/AA rules) on all 16 pages at 320, 375, 390, 430, 768, 1024 and 1440 px, with no sideways scrolling at any width.
- Lighthouse (local production build, simulated mobile and desktop): Performance 98–100, Accessibility 100, Best Practices 100, SEO 100; CLS 0; mobile LCP 0.8–2.2 s.
