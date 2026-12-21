# DayBoard — Official Product Website
## Design & architecture proposal (for review — no code yet)

Status: **Draft 1, awaiting approval.** Nothing in this repository is code yet, and nothing on dayboard.dev, in the `DayBoard` repo or in the `DayBoard-iOS` repo has been or will be changed.

Every product claim below was checked against the source code of `basitazizi/DayBoard` (web + Android) and `basitazizi/DayBoard-iOS` (native iOS), read-only. Anything I could not verify is marked **⚠ needs your confirmation**.

---

## 0. The one constraint that shapes everything

**dayboard.dev is the app itself.** The page at `/` is the signed-in dashboard (`app/(app)/page.tsx`). Several things depend on that address:

- **Android:** the Capacitor app loads `https://dayboard.dev` directly (`capacitor.config.ts`), and `/.well-known/assetlinks.json` is served from it.
- **iOS:** the native app calls `https://dayboard.dev/api/assistant` and the Canvas API (`Config.apiBase`).
- **Google Play** links to `dayboard.dev/privacy` and `dayboard.dev/delete-account`.
- **Supabase** auth redirect URLs and the daily Canvas cron (`vercel.json`) also point at it.

So the marketing site **cannot** take over `dayboard.dev/` without moving the app, and you have said the app must not change. **The website therefore needs its own address** (see §12). "Open DayBoard" buttons will simply link to `https://dayboard.dev`.

---

## 1. Assessment of the existing DayBoard brand

| Element | What exists (verified) | Use on the website |
|---|---|---|
| **Logo** | A "D" whose stem is three rounded agenda rows and whose bowl wraps around them. Rounded-square tile (rx 15/64). Black tile with a white mark, or inverted. Files: `public/icons/logo.svg`, `components/logo-mark.tsx`, iOS `LogoMark.swift`. | Used exactly as drawn. On black it becomes a white tile with a near-black mark (the existing `invert` variant). The logo is not redrawn or recoloured. |
| **Wordmark** | "DayBoard" set in Inter Bold with tight tracking (−0.02em) next to the tile. | Same lockup. |
| **Brand colour** | Since v2 the **default accent is monochrome**: ink `#14161c`, near-black `#0d0d0f` (theme colour, Android splash), and warm paper `#f4f3ee` in light mode. Night theme uses `#0f1116` and `#f2f3f5`. Category colours (teal, amber, rose, blue, green) appear only *inside* the product. | This already matches your black/white/silver request. Pure `#000` becomes the website canvas, and `#0d0d0f` stays the "product" black inside device frames. Category colours appear only in authentic screenshots. |
| **Typography** | Inter (variable) is the app's default font. Nunito, Lora and JetBrains Mono are user options. | Inter throughout. See §6. |
| **Voice** | Short, plain and concrete: "Know what's next", "Your whole day at a glance, in order", "Add anything in one line", "Plan your day. Focus on what matters." | Keep this voice. It's a real asset: it is honest and unhyped. |
| **Promises already made publicly** (Play listing) | Free, no ads, never sells your information. Works without an account. Backup download. Delete from Settings. | Repeat these exactly. Don't add new ones. |

**Verdict:** DayBoard already has a restrained, monochrome, Apple-adjacent identity. The website should **amplify** it with darker surfaces, larger type and some glass and metal, not replace it. The silver accent is new to the brand, so it should be used sparingly: in borders, highlights and the sheen on primary buttons. It should never be a fill colour.

### Screenshot inventory (important)

| Source | What it is | Usable? |
|---|---|---|
| `store-assets/screenshots/*.png` (5) | Play Store frames in light mode with headlines baked in. Demo user "Alex". | Partly. They are good references, but the headlines are burned in. Raw captures are needed for device frames. |
| `store-assets/feature-graphic.png` | Black 1024×500 banner | Yes, as an Open Graph image fallback |
| `mockups/images/*.png` (13) | HTML design mockups. Several use the **old violet accent** (e.g. the wall display). | **No.** They are not the shipping UI. |
| iOS screenshots | **None in the repo** | Needed from you (see §16, Phase 0) |

**Plan for authentic screenshots:**
- **Web and Android:** I capture the live app at dayboard.dev in a headless browser in **guest mode**, using the app's own demo data (`lib/seed-data.ts`). The captures cover phone, tablet, desktop and wall-display (`/display`) sizes, in day and night themes. This only *visits* the site, as any visitor does, and changes nothing.
- **iOS:** you capture from the Simulator or a device. I'll give you a checklist: Today, Calendar, Tasks, the Home Screen widgets (small/medium/large), the Lock Screen widgets, a Live Activity, and Smart Scan only if it's approved. Use `xcrun simctl status_bar … override --time 9:41` for a clean status bar.

---

## 2. Verified feature matrix

Legend: ✅ in the code and shipping on that platform · 🧪 built but platform not released · 🔜 upcoming (shown only if you approve) · — not on that platform

| Feature | Web (dayboard.dev) | Android | iOS (native) | Evidence |
|---|---|---|---|---|
| Today dashboard with **Up next** countdown ("What's Next") | ✅ | ✅ | 🧪 | `pages/dashboard.tsx`, iOS `Today/` |
| Today's plan timeline (classes, study, tasks, deadlines) | ✅ | ✅ | 🧪 | dashboard, `lib/agenda.ts` |
| Daily brief | ✅ | ✅ | 🧪 | `lib/brief.ts` |
| **Add anything in one line** (natural-language quick add, preview before saving) | ✅ | ✅ | 🧪 | `quick-add.tsx`, `quick-parse.ts`, iOS `QuickParse.swift` |
| Calendar (events, repeats) | ✅ | ✅ | 🧪 | `calendar` |
| Tasks with priority and steps | ✅ | ✅ | 🧪 | `tasks`, `task-priority.ts` |
| **School:** classes, assignments, exams, grades and averages | ✅ | ✅ | 🧪 | `pages/school.tsx`, iOS `SchoolView` |
| **Auto-planned study sessions** before exams ("personalized daily planning") | ✅ | ✅ | 🧪 | `lib/planner.ts`, iOS `Planner.swift` |
| Habits with streaks | ✅ | ✅ | 🧪 | `habits`, `streaks.ts` |
| Focus timer with breaks and sounds | ✅ | ✅ | 🧪 | `focus-page.tsx`, iOS `FocusView` |
| Notes | ✅ | ✅ | 🧪 | |
| Insights | ✅ | ✅ | 🧪 | `insights.ts`, iOS `InsightMath.swift` |
| Assistant ("What should I work on next?") | ✅ | ✅ | 🧪 | `/api/assistant` (shared by iOS) |
| Search everything | ✅ (command palette) | ✅ | 🧪 | `command-palette.tsx`, iOS `SearchView` |
| **Customizable dashboard** (rearrange cards), themes, accents, fonts, backdrops | ✅ | ✅ | 🧪 (Customize Today) | `settings`, iOS `CustomizeTodaySheet` |
| **Canvas LMS import** (Calendar Feed link: titles, due dates, class, link; daily refresh) | ✅ | ✅ | 🧪 | `lib/canvas/*`, cron, iOS `CanvasView` |
| **Wall display mode** | ✅ (`/display`) | — | — | `pages/display.tsx` |
| **Cross-device sync** (with an account) | ✅ | ✅ | 🧪 | Supabase, same tables |
| Works without an account (guest, data stays on the device) | ✅ | ✅ | 🧪 | `local-data.ts`, iOS `GuestStore` |
| Reminders / notifications | ✅ (browser) | ✅ (local notifications) | 🧪 | `use-reminders`, `native-reminders` |
| Backup download | ✅ | ✅ | ⚠ not verified on iOS | `lib/backup.ts` |
| Delete account in the app | ✅ | ✅ | ⚠ verify | `api/account/delete` |
| Sign in: email + password, Google | ✅ | ✅ | 🧪 | |
| **Sign in with Apple** | — | — | 🧪 | iOS `AuthStore.swift` |
| **Home Screen widgets** (small, medium, large) | — | — | 🧪 | `TodayWidget.swift` |
| **Lock Screen widgets** (circular, rectangular, inline) | — | — | 🧪 | same |
| **Live Activities** (focus round, class, event or deadline on the Lock Screen, with Done/Skip buttons) | — | — | 🧪 | `DayBoardActivity.swift` |
| **Smart Scan** (add a timetable or rota from a photo, processed on the iPhone) | — | — | 🔜 **only if approved** | `Scan/`, `SMART_SCAN_PLAN.md` |
| Voice input / add from photo (web) | ⚠ | ⚠ | — | The privacy policy mentions them, but the Play listing says they are "not in this version". **Please confirm.** |

**Release status:**
- **Web:** live. ✅
- **Android:** a Play listing is prepared. **⚠ Is it published? Please send the Play URL.** Until you confirm, the site will say "Coming to Google Play".
- **iOS:** built, not yet submitted. Shown as "Coming to iPhone" with the waitlist. Minimum **iOS 26**.

---

## 3. Sitemap

```
/                     Home
/features             All features (deep dive; homepage links here)
/android              Android
/ios                  iOS — premium product page
/web                  Web app
/waitlist             iOS waitlist (focused, no main nav distractions)
/waitlist/confirm     Double-opt-in landing (token in URL)
/waitlist/remove      Remove me from the waitlist
/security             Privacy & Security (plain-language)
/technology           Technology & integrations
/support              Help center + FAQ (client-side search)
/about                About DayBoard
/legal                Legal center (index)
  /privacy            Privacy Policy
  /terms              Terms of Service
  /data-deletion      Account & data deletion
  /cookies            Cookie & storage notice (short — see §11)
  /acceptable-use     Acceptable Use (short; could be a Terms section instead)
/sitemap.xml  /robots.txt  /opengraph-image (per page)
```

"FAQ" and "Contact" in the footer are anchors: `/support#faq` and `/support#contact`. Platform privacy disclosures (Android permissions, iOS camera, Canvas, waitlist) are sections of `/privacy` with deep links. Separate pages would leave four documents to keep in sync.

---

## 4. Visual design direction (choose one)

### A. **"Obsidian"** — recommended
Pure black canvas, white editorial type, silver hairlines, and glass only where it adds depth (the nav, floating chips, the waitlist card). Screenshots provide the only colour on the page, so the product shines. This is the closest match to your brief and to the Play feature graphic.

### B. **"Paper & Graphite"**
The app's own warm paper (`#f4f3ee`) as the base, with graphite type and black device frames. It's very calm and close to the app's default light look, but less "futuristic". Glass is barely visible on light backgrounds.

### C. **"Night & Day"** (hybrid)
Black for the hero, platform and waitlist sections, with occasional "daylight" chapters in paper white for feature explanations and legal pages. It's Apple-like rhythm and echoes DayBoard's own Day/Night themes. It's more complex to balance.

I recommend **A**, with the legal and support pages kept on black but with wider, calmer text measures.

---

## 5. Colour palette (Direction A)

| Token | Hex | Role |
|---|---|---|
| `--black` | `#000000` | Page canvas |
| `--graphite-950` | `#0d0d0f` | Product black (inside device frames, matches the app) |
| `--graphite-900` | `#141518` | Raised sections |
| `--graphite-700` | `#2a2c31` | Dividers on hover, inactive controls |
| `--silver-500` | `#8e9199` | Secondary text (meets 4.5:1 contrast on black) |
| `--silver-300` | `#c4c7cd` | Metallic accent, borders, icons |
| `--platinum-100` | `#e6e6e3` | Tertiary highlights |
| `--white` | `#ffffff` | Headlines, primary buttons, body text at 92% |
| `--glass` | `rgba(255,255,255,0.06)` + `backdrop-filter: blur(24px) saturate(160%)` | Floating surfaces |
| `--glass-edge` | 1px gradient border: `rgba(255,255,255,.28) → .06 → .18` | The "metal rim" |
| `--metal` | `linear-gradient(135deg,#f5f5f4 0%,#bfc2c7 35%,#8d9096 55%,#e9e9e7 100%)` | Used **only** for the logo-tile sheen and the primary-button edge highlight |

Status colours stay monochrome: **Available** is a white dot, **In development** is a silver ring, and **Coming soon** is a dashed silver ring. They're labelled with text, never colour alone.

---

## 6. Typography system

**Inter** (variable, self-hosted via `next/font`, the same family as the app), using its *Display* optical size for large headings.

| Style | Desktop | Mobile | Weight | Tracking |
|---|---|---|---|---|
| Display (hero) | 112 px / 0.95 | 52 px / 1.0 | 700 | −0.045em |
| H1 (page) | 72 / 1.0 | 40 / 1.05 | 700 | −0.035em |
| H2 (section) | 48 / 1.05 | 32 / 1.1 | 650 | −0.03em |
| H3 | 24 / 1.2 | 20 / 1.25 | 600 | −0.015em |
| Eyebrow | 13 / 1 caps | 12 | 600 | +0.14em (the app's "UP NEXT" style) |
| Body L | 21 / 1.5 | 18 / 1.5 | 400 | −0.01em |
| Body | 17 / 1.6 | 16 / 1.6 | 400 | 0 |
| Legal body | 16 / 1.75, max 68ch | | 400 | 0 |

Headlines use `text-wrap: balance`, and body text uses `text-wrap: pretty`. Numbers use tabular figures (`font-variant-numeric: tabular-nums`), as the app's clock does.

*Alternative considered:* Geist or SF Pro. SF Pro can't be licensed for the web, and Geist would break continuity with the app, so I recommend Inter.

---

## 7. Liquid Glass component design

Glass is a **material for floating things**, never for blocks of text.

| Component | Treatment |
|---|---|
| **Nav bar** | A floating pill, inset 12 px from the top, with 24 px blur and 6% white fill plus a metal-rim border. Over the hero it's fully transparent. After 40 px of scroll it fades into glass with a soft shadow. |
| **Primary button** ("Join iOS Waitlist") | Solid white with black text, and a 1 px top highlight from `--metal`. On hover a light sweep crosses once (600 ms). |
| **Secondary button** ("Open DayBoard") | Glass pill with a white label and an arrow that slides 2 px on hover. |
| **Floating chips** around devices | Small glass tags with real UI labels such as "Up next · in 25 min" or "1 planned for you". Each anchors to something visible in the screenshot. |
| **Waitlist card** | The largest glass surface: 32 px blur over a soft silver radial glow behind the iPhone. |
| **Platform cards** | Graphite (not glass) with a metal-rim border and a status pill. |
| **Fallbacks** | Without `backdrop-filter` support, or under `prefers-reduced-transparency`, surfaces become solid `#141518`. Body text never sits on glass. |

---

## 8. Navigation and footer

**Desktop navigation (floating glass pill):**
```
 [◼D DayBoard]   Overview  Features  Platforms▾  Privacy & Security  Support      [Open DayBoard ↗]  [Join iOS Waitlist]
```
"Platforms" opens a small glass menu with Android, iOS and Web, each with a status pill.

**Mobile navigation:** logo, a compact "Waitlist" pill, and a menu button. The menu opens a full-height black sheet with large 32 px links, both CTAs pinned to the bottom, and a focus trap. All touch targets are at least 44 px.

**Footer:**
```
◼D DayBoard
Your day. In focus.

Product            Resources          Legal                    Stay connected
Overview           Support            Privacy Policy           iOS Waitlist
Features           FAQ                Terms of Service         (social links — only verified ones)
Android            Technology         Privacy & Security
iOS                About              Data Deletion
Web App ↗          Contact            Cookies & Storage

© 2026 DayBoard. ⚠ owner name/entity to confirm        Free · No ads · Never sells your information
```

---

## 9. Homepage layout

**Desktop (1440 px):**
```
┌──────────────────────────── glass nav ────────────────────────────┐
│                                                                   │
│                     YOUR DAY. IN FOCUS.        (display, white)   │
│        DayBoard brings your schedule, tasks, assignments and      │
│        daily priorities together in one organized place.          │
│              [ Get DayBoard ]   [ Join iOS Waitlist ]             │
│                                                                   │
│      ┌───────────── desktop browser (web, night) ─────────────┐   │
│      │                                                        │   │
│   ┌──┴──┐  (Android, left, −6°)                  (iPhone, right, front) ┌──┐
│   │     │                                                     │    │
│   └─────┘  glass chip: "Up next · Chemistry · in 25 min"      └────┘
├───────────────────────────────────────────────────────────────────┤
│  INTRO — one large sentence, words light up on scroll:            │
│  "Classes, assignments, exams, tasks and habits —                 │
│   in one place, in order."                                        │
├───────────────────────────────────────────────────────────────────┤
│  FEATURE STORY (sticky device left, text steps right)             │
│   01 Know what's next      → Up next card                         │
│   02 Add anything in one line → quick-add preview                 │
│   03 Study plans that make themselves → planned sessions          │
│   04 School, sorted        → School page                          │
│   05 Make it yours         → dashboard rearrange / themes         │
├───────────────────────────────────────────────────────────────────┤
│  BENTO GRID (graphite tiles, real crops)                          │
│  [Canvas import  ][Focus & habits][Insights]                      │
│  [Wall display — wide tile, 16:9 screenshot          ][Sync]      │
├───────────────────────────────────────────────────────────────────┤
│  BUILT FOR iPHONE (preview)  Widgets · Live Activities · Apple    │
│  sign-in   — label: "Coming to the App Store"  [Join waitlist]    │
├───────────────────────────────────────────────────────────────────┤
│  PLATFORMS: three cards  Web ● Available | Android ◐ status | iOS ○ Coming │
├───────────────────────────────────────────────────────────────────┤
│  PRIVACY: "Your plans are yours."  4 facts  → Privacy & Security  │
├───────────────────────────────────────────────────────────────────┤
│                 MAKE EVERY DAY COUNT.                             │
│      [Open DayBoard]  [Google Play*]  [Join iOS Waitlist]         │
└────────────────────────────── footer ─────────────────────────────┘
```
*The Play button appears only once the listing is confirmed live.

**Mobile (390 px), recomposed rather than shrunk:**
- **Hero:** headline in 3 lines, the two CTAs stacked full width, then *one* phone straight on with a glass chip. Android and desktop appear further down, in the platform section.
- **Feature story:** each step becomes a full-bleed card with its screenshot above the text. There is no sticky device, because sticky stacks fight the iOS toolbar.
- **Bento grid:** a single column, with the wall display as a horizontally scrollable 16:9 card with snap points.
- **Platforms:** three stacked cards with the status pill top right.
- No horizontal overflow, enforced with `overflow-x: clip` on the root and a Playwright check at 320 px.

**Platform pages:**
- **/ios:** the most Apple-like page. Full-black hero with "DayBoard. Built for iPhone." and a centered iPhone. Then sections for:
  - Native SwiftUI, with the iOS 26 Liquid Glass tab bar shown in a screenshot
  - Widgets: an interactive selector for Small, Medium, Large and Lock Screen
  - Live Activities: a Lock Screen with Dynamic Island
  - Sign in with Apple
  - Smart Scan, only if approved
  - Release status, then the waitlist.
- **/android:** overview and screenshots, features (identical to web), Google Play status, installation steps, requirements, permissions table, Android privacy notes and support.
  - Requirements: ⚠ min SDK to confirm from `android/variables.gradle`.
  - Permissions: notifications for reminders, internet. ⚠ To be confirmed from the manifest.
- **/web:** a browser-framed hero and a feature list, plus:
  - Browser compatibility: current Chrome, Edge, Safari and Firefox. ⚠ To be confirmed by testing.
  - Wall display: the `/display` story, "a calm screen for your desk or wall".
  - Sync, and "works without an account".
  - A big **Open DayBoard ↗** button.

---

## 10. iOS waitlist page (`/waitlist`)

```
                        ◼D
               DayBoard. Coming to iPhone.
      A beautifully organized day, designed for iPhone.
   Join the waitlist to hear when DayBoard is on the App Store.

        ┌─ glass card ──────────────┐      ┌─────────┐
        │ Email address *           │      │ iPhone  │  (real Today screen,
        │ First name (optional)     │      │         │   soft silver glow)
        │ ☐ Email me once when      │      │         │
        │   DayBoard is on the      │      └─────────┘
        │   App Store. (required)   │
        │ [ Turnstile — managed ]   │
        │ [   Join the Waitlist   ] │
        │ We only use your email for this. Privacy Policy │
        └───────────────────────────┘
```
- **Minimal nav:** the logo only (it goes home) and "Back". No footer columns, only a legal line.
- **Form states:**
  - Idle, then Submitting (the button shows a spinner, the form gets `aria-busy`, and inputs are disabled).
  - **Check your inbox:** "Almost there — we've sent a link to confirm your email." This is the *same message* whether or not the email was already on the list, which prevents enumeration.
  - **Confirmed** (on `/waitlist/confirm`): "You're on the list. We'll let you know when DayBoard arrives on the App Store."
  - Errors: field-level messages linked with `aria-describedby`, a polite live region and focus moved to the first error. Generic network errors read "Something went wrong. Please try again."
- **Consent:** an unticked box, required, worded narrowly: launch notification only, nothing else. The consent text version is stored with the record.
- **No counters, no "spots left".**

---

## 11. Legal and privacy structure

**What exists today:** `dayboard.dev/privacy` (updated 23 Nov 2026) and `/delete-account`. Both are accurate for **web and Android only**.

**Gaps** the new policy must cover, all verified in the code:
1. **The iOS app:** Sign in with Apple, Home and Lock Screen widgets, Live Activities, a guest JSON file stored on the phone, and the camera permission for Smart Scan if approved.
2. **The waitlist:** email, optional first name, consent record, IP hash for abuse prevention (kept 24 h), and an email provider.
3. **Cloudflare Turnstile:** it's used on the app's sign-in but isn't mentioned in the current policy.
4. **Voice and photo input:** reconcile the policy with the Play listing. ⚠

**Proposed pages:**

| Page | Contents | Needed? |
|---|---|---|
| `/privacy` | Everything in your list (§9 of your brief), with platform sections for Web, Android, iOS, Canvas and Waitlist | **Yes.** A complete, current policy. |
| `/terms` | Acceptance, accounts, acceptable use, IP, availability, third-party integrations (Canvas, Google, Apple), termination, "as is" and limitation of liability, changes, contact | **Yes.** DayBoard has none today. App Store review expects terms or uses Apple's standard EULA. |
| `/data-deletion` | How to delete in each app; what is deleted (straight away, per the current code); waitlist removal; email requests | **Yes** (Play requires a URL) |
| `/cookies` | Short storage notice. The site and app use **no advertising or analytics cookies** (none in the code). They use only local storage for preferences, sign-in session storage, and Turnstile. | A short page is enough. ⚠ Confirm there is no Vercel Analytics. |
| `/acceptable-use` | | **Fold into the Terms**. Not needed separately. |

**Decision for you:** Google Play currently links to `dayboard.dev/privacy`, which stays unchanged. The new `/privacy` on the website would become the complete version. To avoid two diverging policies, you could later choose to point the app's page at the new one. That's your change to make, whenever you decide; I won't touch it.

**⚠ Needs your confirmation or legal review** before anything is published:
- Owner name or legal entity, and country/state of residence. These decide governing law and the privacy rights section (GDPR/UK GDPR/CCPA wording).
- Contact email. The Play listing uses the address in `lib/site.ts`; is that the support address too?
- The minimum age. The current policy says **13+**; for the EU some countries require 16, so decide whether to say "13+, or older where local law requires".
- Whether any analytics are planned.
- Terms: liability cap and dispute wording. I'll draft them in plain language, **but a lawyer should review them**. I'll mark the draft clearly.

---

## 12. Domain and deployment architecture

```
                   ┌──────────────── Vercel ────────────────┐
  dayboard.dev ───►│ Project: dayboard   (UNCHANGED)        │ app, /privacy, /delete-account,
                   │                                        │ /api/assistant, Android, iOS API
                   ├────────────────────────────────────────┤
  ⚠ new address ──►│ Project: dayboard-web (this repo)      │ marketing site, static pages,
                   │  Next.js 16, mostly static             │ one server route: /api/waitlist
                   └───────────────┬────────────────────────┘
                                   │ server-only key
                                   ▼
                      Supabase: waitlist store (see §13)
                      Cloudflare Turnstile (free)
                      Email sender for confirmation (see §15)
```

**Choose the website's address:**

| Option | Example | DNS change? | Notes |
|---|---|---|---|
| **1. Subdomain** (recommended) | `www.dayboard.dev`, `about.dayboard.dev` or `get.dayboard.dev` | Adds **one new record**; existing records untouched | ⚠ I couldn't check from here whether `www` is already in use (for example as a redirect to the app). If it is, choose another subdomain. |
| 2. Separate domain | e.g. `dayboard.app` or `getdayboard.com` | New domain only | About $10–20/year. Clean separation, but a second name to build trust in. |
| 3. Swap (future only) | Marketing at `dayboard.dev`, app at `app.dayboard.dev` | Major | Would change the app, Android, the iOS API base, Supabase redirects and Play links. **Off the table, per your instruction.** Listed only for completeness. |

Nothing goes live until you add the record yourself or approve it. Before that, previews are on a free `*.vercel.app` URL.

---

## 13. Waitlist database architecture

**Recommendation: a separate, free Supabase project (`dayboard-waitlist`).**
- It is completely separate from the app's database, so there is **no change to production**, and no route at all from the waitlist to app user data.
- **Trade-off:** free projects pause after about a week of no activity. A paused project would block signups. Mitigation: a daily Vercel cron makes one harmless query. ⚠ This needs checking against Supabase's current pause rules. Alternatively, use your existing project in a new private schema, but that **is** a production database change and needs your separate approval.

**Schema (in a schema named `waitlist`, *not* exposed through the Data API):**
```sql
create table waitlist.subscribers (
  id                   uuid primary key default gen_random_uuid(),
  email                citext not null unique check (length(email) <= 254),
  first_name           text check (length(first_name) <= 50),
  status               text not null default 'pending'
                       check (status in ('pending','confirmed','unsubscribed')),
  consent_version      text not null,           -- e.g. 'ios-launch-v1'
  consented_at         timestamptz not null default now(),
  confirm_token_hash   bytea,                    -- SHA-256; raw token only in the email
  confirm_expires_at   timestamptz,
  confirmed_at         timestamptz,
  removal_token_hash   bytea not null,           -- for one-click removal links
  created_at           timestamptz not null default now()
);

create table waitlist.attempts (                 -- for rate limiting only
  ip_hash    bytea not null,                     -- HMAC(ip, server secret)
  created_at timestamptz not null default now()
);
```
- **RLS on with no policies.** `anon` and `authenticated` get **no grants** on the schema. The browser cannot reach the data in any way.
- Only the website's server route writes, through **security-definer functions**: `waitlist.join(...)`, `waitlist.confirm(token)` and `waitlist.remove(token)`. The server key lives only in Vercel server environment variables (never `NEXT_PUBLIC_*`).
- **Retention:**
  - Unconfirmed rows are deleted after 7 days.
  - `attempts` rows are deleted after 24 h.
  - Removing yourself deletes the row. It doesn't just flag it.
  - After the App Store launch email goes out, the whole list is deleted. That promise goes into the privacy policy. ⚠ Confirm.

**Request flow:**
1. `POST /api/waitlist`: same-origin check, JSON body ≤ 2 KB, Turnstile verified server-side (hostname and action checked), honeypot field, rate limits (5/hour/IP, 20/day/IP, global ceiling), strict validation (email syntax and length, name characters), then `join()`.
2. If the email is new, send the confirmation email. If it's pending, resend at most once every 10 minutes. If it's already confirmed, send nothing. **The response is identical in every case.**
3. The link `/waitlist/confirm?t=…` confirms the address and shows the success message.
4. Every email includes a one-click removal link, `/waitlist/remove?t=…`.

---

## 14. Security threat model

| Threat | Mitigation |
|---|---|
| Bots / mass signups | Turnstile (managed), honeypot, per-IP and global rate limits in Postgres (survives serverless cold starts, unlike in-memory limits) |
| Signing up someone else's email | Double opt-in. Unconfirmed rows are never mailed again and expire in 7 days. |
| Email enumeration | Identical response and timing for new, pending and confirmed emails. No "already registered" message. |
| Duplicates | `citext unique`, and the insert is idempotent |
| SQL injection | Parameterised RPC calls only, no string-built SQL. Inputs are length-capped in the app and the database. |
| XSS | React escaping, no `dangerouslySetInnerHTML` outside fixed JSON-LD, and a strict CSP (below) |
| Credential exposure | The service key is server-only, plus a CI check that fails the build if a secret pattern appears in client bundles. `.env*` is gitignored. |
| Unauthorized data access | The schema isn't exposed. There are no anon grants. App user data is in a different project. |
| Email bombing via resend | Resend at most once per 10 minutes per address, plus per-IP limits |
| Token theft or guessing | 32-byte random tokens, stored only as hashes, expiring in 48 h, single use |
| Clickjacking, sniffing, downgrade | `frame-ancestors 'none'`, `X-Content-Type-Options`, HSTS, the same header set as the app |
| CSRF | JSON-only endpoint plus an `Origin` check plus Turnstile |
| Supply chain | Minimal dependencies (§16), lockfile committed, Dependabot alerts |
| Misleading claims | A content rule: no "100% secure" or "military-grade". Planned items are labelled "Planned". |

**CSP for the website** (stricter than the app's, because it needs no Supabase in the browser):
`default-src 'self'; script-src 'self' https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com; connect-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'`. Fully static pages can avoid `'unsafe-inline'` scripts; JSON-LD is the exception. I'll test whether nonces or hashes keep pages static.

**The `/security` page** will describe the **existing, verified** measures in plain language:
- Row-level security, so each person can reach only their own rows.
- Per-account row and text-length limits (the iOS repo's `abuse_limits` migration; ⚠ confirm it is live).
- Turnstile on email sign-in, sign-up and reset.
- Encrypted connections.
- The Canvas feed link is stored on the server and never shown again.
- Account deletion is immediate.
- Guest mode keeps data on the device.
- Smart Scan works on the iPhone (if approved).

It **won't** name the Supabase project, the endpoints or the limit values.

---

## 15. Estimated operating costs

| Item | Cost |
|---|---|
| Vercel hosting (Hobby) | $0. ⚠ The Hobby plan is for non-commercial use. DayBoard is free with no ads, which likely fits, but check Vercel's terms if that changes. Pro is $20/month. |
| Supabase waitlist project (free tier) | $0 |
| Cloudflare Turnstile | $0 |
| Confirmation emails (e.g. Resend's free tier, about 3,000/month) | $0. **Needs DNS records (SPF/DKIM) on the sending domain**, which is a DNS change for you to approve. |
| Domain | $0 for a subdomain, or about $10–20/year for a new domain |
| **Total** | **$0/month** at expected volumes |

---

## 16. Technology choices and implementation roadmap

**Stack** (matching the app so you maintain one skill set): Next.js 16 (App Router, static generation), React 19, TypeScript, Tailwind CSS v4, `next/font` (Inter) and `next/image`.

**New runtime dependencies:** `@supabase/supabase-js`, used **only on the server**. Nothing else is added:
- **Animation:** plain CSS (scroll-driven animations with an IntersectionObserver fallback, and the View Transitions API between pages). No Motion or GSAP. The JavaScript budget is about 60 KB per page after compression.
- **Help center search:** a tiny local index, with no library.

**Animations and interactions:**
- **Hero:** devices rise 24 px and fade in, staggered 80 ms, once on load. The glass chip slides in last.
- **Scrolling:** gentle parallax on devices (at most 4% of scroll distance, transform only). Feature screenshots crossfade as each text step enters view. This is normal scrolling: **no hijacking, no pinned page locks**.
- **Hover:**
  - A one-time metal sheen on the primary button.
  - Device tilt of at most 3° on fine pointers only.
  - Underlines grow on links.
- **Navigation:** the glass nav fades in on scroll. Page changes use a 200 ms View Transition crossfade.
- **Reduced motion:** under `prefers-reduced-motion`, everything appears in its final state with no movement. Nothing important depends on animation.
- **Never:** particles, looping backgrounds, 3D objects or loading screens.

**SEO:**
- Per-page `metadata` with a canonical URL and generated Open Graph images (black with the logo, headline and a device crop).
- `sitemap.ts` and `robots.ts`.
- JSON-LD: `Organization`, plus `SoftwareApplication` for Web and Android with `offers.price: 0`. iOS gets no `SoftwareApplication` until it launches. **No `aggregateRating` and no reviews.**
- Semantic landmarks and descriptive `alt` text for every screenshot.
- Keywords used honestly: student planner, daily planner, schedule, assignments, Canvas.

**Roadmap:**

| Phase | Work | Your input needed |
|---|---|---|
| **0. Decisions** | Answer the open questions below | ✅ |
| **1. Foundations** | Repo scaffold, design tokens, typography, nav, footer, glass components, CSP and headers, CI (build, lint, type-check, secret scan, Playwright at 320, 390, 768, 1440 and 1920 px) | |
| **2. Screenshots** | Automated web/Android captures from guest mode, plus your iOS captures. Optimised AVIF/WebP. | iOS captures |
| **3. Home + platform pages** | `/`, `/features`, `/web`, `/android`, `/ios` | Review |
| **4. Waitlist** | Supabase project and migration (I'll give you the SQL to run, or run it once you approve), API route, Turnstile, email templates, confirm and remove pages, security tests | Supabase project, Turnstile site key, email DNS |
| **5. Trust pages** | `/security`, `/technology`, `/about`, `/support` | Facts to confirm |
| **6. Legal** | Drafts of `/privacy`, `/terms`, `/data-deletion` and `/cookies`, marked "draft — review" | Legal review |
| **7. Launch** | Lighthouse ≥ 95 in all four categories, an accessibility pass (axe plus a keyboard pass), then you connect the domain | Domain/DNS |

The pages ship in this repo on branch `claude/beautiful-galileo-4ff7jz`, with preview deploys only until you approve launch.

---

## Open questions (please answer before Phase 1)

1. **Design direction:** A "Obsidian" (recommended), B "Paper & Graphite", or C "Night & Day"?
2. **Website address:** which subdomain (is `www.dayboard.dev` free?) or a new domain?
3. **Android:** is DayBoard live on Google Play? If so, what's the URL? What's the minimum Android version?
4. **iOS:** will you capture Simulator screenshots (I'll send a checklist)? Should the site name *any* timeframe ("early 2027") or just say "Coming soon"? I recommend "Coming soon".
5. **Upcoming features:** may the site show **Smart Scan** as "Coming to iPhone"? What is the status of **voice input and add-from-photo** on the web?
6. **Waitlist storage:** a separate free Supabase project (recommended), or a private schema in the existing one?
7. **Confirmation email:** OK to use Resend's free tier, which needs DNS records you add? Or should we skip double opt-in? I don't recommend skipping it.
8. **Identity for legal pages:** the owner name or entity to show in the copyright and Terms, your country/state, and the support email.
9. **Social accounts:** any verified ones to link?
10. **About page:** a few sentences in your own words on why you built DayBoard. I won't invent a founding story.
