/**
 * Facts the whole site relies on. Change them here and every page follows.
 * Anything marked "confirm" is still waiting on the owner before launch (see docs/LAUNCH_CHECKLIST.md).
 */

/** Where this marketing site lives: getdayboard.app. dayboard.dev stays the app. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://getdayboard.app").replace(/\/$/, "");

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
export const CONTACT_EMAIL = "support@getdayboard.app";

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
export const IOS_SCREENS: Record<"today" | "welcome" | "lockScreen" | "homeWidgets" | "smartScan", string | null> = {
  today: "/screens/ios-today.webp",
  welcome: "/screens/ios-welcome.webp",
  lockScreen: null,
  homeWidgets: null,
  smartScan: null
};

/** Legal pages are final. Set to false to show a "draft" notice again. */
export const LEGAL_REVIEWED = true;
export const LEGAL_UPDATED = "December 21, 2026";
/** The Privacy Policy and Terms (which share the list of outside services) were last changed on this date. */
export const PRIVACY_UPDATED = "December 23, 2026";

/** Shown beside iPhone screenshots: the app is still before release. */
export const IOS_PREVIEW_NOTE = "Early look at the iPhone app. The design can change at any time.";
