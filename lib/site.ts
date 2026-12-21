/**
 * Facts the whole site relies on. Change them here and every page follows.
 * Anything marked "confirm" is still waiting on the owner before launch (see docs/LAUNCH_CHECKLIST.md).
 */

/** Where this marketing site lives. Confirmed by the owner: www.dayboard.dev (dayboard.dev itself stays the app). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.dayboard.dev").replace(/\/$/, "");

/** The DayBoard web app. This site only links to it and never changes it. */
export const APP_URL = "https://dayboard.dev";
export const APP_HOST = "dayboard.dev";
export const WALL_DISPLAY_URL = "https://dayboard.dev/display";

/** Google Play listing, confirmed by the owner. */
export const PLAY_URL = "https://play.google.com/store/apps/details?id=dev.dayboard.app";

/** iOS status. It is not on the App Store: never link to a store page until it is. */
export const IOS_STATUS = "Preparing for TestFlight";
export const IOS_APP_NAME = "DayBoard: Student Planner";

/** Public contact address, the same one the app's privacy page and the Play listing use. Confirm: support address. */
export const CONTACT_EMAIL = "aziziabdulbasit35@gmail.com";

/**
 * Arvylin is the name of DayBoard's independent developer. It is not a registered company and holds no
 * trademark: never describe it as a company, corporation or LLC. Update `registered` if that changes.
 */
export const COMPANY = {
  name: "Arvylin",
  url: "https://arvylin.com",
  registered: false,
  /** Country whose laws govern the Terms, confirmed by the owner. Add the US state here if one is chosen. */
  country: "the United States"
};

export const TAGLINE = "Your day. In focus.";
export const DESCRIPTION =
  "DayBoard brings your classes, assignments, tasks, habits and daily schedule together, so you always know what to do next.";

/**
 * Real iPhone screenshots, once you add them to public/screens/ios/.
 * While a value is null the site shows no iPhone screen at all, rather than a made-up one.
 */
export const IOS_SCREENS: Record<"today" | "lockScreen" | "homeWidgets" | "smartScan", string | null> = {
  today: null,
  lockScreen: null,
  homeWidgets: null,
  smartScan: null
};

/** Legal pages show a "draft" notice until the owner has reviewed them. */
export const LEGAL_REVIEWED = false;
export const LEGAL_UPDATED = "December 21, 2026";
