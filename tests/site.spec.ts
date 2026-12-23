import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PAGES = [
  "/", "/features", "/android", "/ios", "/web-app", "/waitlist", "/about", "/technology", "/support", "/faq", "/contact",
  "/privacy-security", "/privacy", "/terms", "/data-deletion", "/cookies"
];
const WIDTHS = [320, 375, 390, 430, 768, 1024, 1440];

async function noHorizontalScroll(page: Page) {
  const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  expect(sw, "page scrolls sideways").toBeLessThanOrEqual(cw);
}

test.describe("every page", () => {
  for (const path of PAGES) {
    test(`${path} renders, has one h1 and a unique title`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/DayBoard/);
      expect(await page.locator('link[rel="canonical"]').count()).toBe(1);
      expect(errors).toEqual([]);
    });
  }

  test("titles are unique", async ({ page }) => {
    const titles = new Set<string>();
    for (const path of PAGES) {
      await page.goto(path);
      titles.add(await page.title());
    }
    expect(titles.size).toBe(PAGES.length);
  });
});

test.describe("accessibility (axe, WCAG 2.2 AA)", () => {
  for (const width of WIDTHS) {
    for (const path of PAGES) {
      test(`${path} at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.goto(path);
        await noHorizontalScroll(page);
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(", ")}`)).toEqual([]);
      });
    }
  }
});

test.describe("theme", () => {
  const background = () => getComputedStyle(document.body).backgroundColor;

  test("opens in white, switches to black, and remembers it", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");
    expect(await page.evaluate(background)).toBe("rgb(255, 255, 255)");
    const toggle = page.getByRole("button", { name: "Black theme" });
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    expect(await page.evaluate(background)).toBe("rgb(0, 0, 0)");
    await page.goto("/waitlist");
    expect(await page.evaluate(background)).toBe("rgb(0, 0, 0)");
    await page.getByRole("button", { name: "Black theme" }).click();
    await page.reload();
    expect(await page.evaluate(background)).toBe("rgb(255, 255, 255)");
  });

  for (const path of PAGES) {
    test(`${path} is accessible in black`, async ({ page }) => {
      await page.addInitScript(() => localStorage.setItem("theme", "dark"));
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(", ")}`)).toEqual([]);
    });
  }
});

test.describe("links", () => {
  test("every internal link resolves", async ({ page, request }) => {
    const seen = new Set<string>();
    for (const path of PAGES) {
      await page.goto(path);
      const hrefs = await page.$$eval("a[href^='/']", (as) => as.map((a) => (a as HTMLAnchorElement).getAttribute("href")!.split("#")[0]!));
      hrefs.forEach((h) => seen.add(h || "/"));
    }
    for (const href of seen) {
      const res = await request.get(href);
      expect(res.status(), href).toBe(200);
    }
  });

  test("no page says Android is coming soon, or links to an App Store page", async ({ page }) => {
    for (const path of PAGES) {
      await page.goto(path);
      const text = (await page.locator("body").innerText()).toLowerCase();
      expect(text).not.toContain("coming soon");
      expect(await page.locator("a[href*='apps.apple.com']").count()).toBe(0);
    }
  });
});

test.describe("navigation", () => {
  test("mobile menu opens, closes with Escape and returns focus", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const button = page.getByRole("button", { name: "Open menu" });
    await button.click();
    await expect(page.getByRole("link", { name: "Privacy & Security" }).first()).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  });

  test("skip link moves focus to the content", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  });

  test("unknown pages return the custom 404", async ({ page }) => {
    const res = await page.goto("/not-a-real-page");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Not on");
  });
});

test.describe("demos use sample data only", () => {
  test("Up next follows the slider", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("UP NEXT · STARTS IN 25 MIN")).toBeVisible();
    await page.getByLabel("Move through the day").fill("560");
    await expect(page.getByText("HAPPENING NOW")).toBeVisible();
    await page.getByLabel("Move through the day").fill("1300");
    await expect(page.getByText("UP NEXT · TOMORROW")).toBeVisible();
  });

  test("Smart Scan review adds only ticked items, and sends nothing", async ({ page }) => {
    const calls: string[] = [];
    page.on("request", (r) => {
      if (r.method() !== "GET") calls.push(r.url());
    });
    await page.goto("/");
    await page.getByRole("checkbox").first().uncheck();
    await page.getByRole("button", { name: "Add 3 items" }).click();
    await expect(page.getByText("3 added to your DayBoard")).toBeVisible();
    expect(calls).toEqual([]);
  });

  test("Canvas sample import fills the list", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Import the sample feed" }).click();
    await expect(page.getByText("Found 4 courses, 3 assignments, 1 exam")).toBeVisible();
  });

  test("habit check-in updates the streak", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Check in Gym" }).click();
    await expect(page.getByText("3-day streak")).toBeVisible();
  });
});

test.describe("iOS waitlist (closed in tests: nothing reaches Resend)", () => {
  test("the API refuses sign-ups while the waitlist is off", async ({ request }) => {
    const res = await request.post("/api/waitlist", { data: { email: "delivered@resend.dev" } });
    expect(res.status()).toBe(503);
  });

  test("the old address redirects to /waitlist", async ({ request }) => {
    const res = await request.get("/ios-waitlist", { maxRedirects: 0 });
    expect(res.status()).toBe(308);
    expect(res.headers()["location"]).toBe("/waitlist");
  });

  test("every Join iOS Waitlist link goes to /waitlist", async ({ page }) => {
    for (const path of ["/", "/ios", "/support"]) {
      await page.goto(path);
      const hrefs = await page.locator("a").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
      expect(hrefs.filter((h) => h?.includes("ios-waitlist"))).toEqual([]);
    }
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Join iOS Waitlist" }).first()).toHaveAttribute("href", "/waitlist");
  });

  test("the form checks the email before sending", async ({ page }) => {
    await page.goto("/waitlist");
    const email = page.getByRole("textbox", { name: /^Email/ });
    await email.fill("alex@school");
    await page.getByRole("button", { name: "Join the waitlist" }).click();
    await expect(page.locator("form [role=alert]")).toContainText("Enter a full email address");
    await expect(email).toHaveAttribute("aria-invalid", "true");
    await expect(email).toBeFocused();
  });

  test("name and reason are optional, and checked when given", async ({ page }) => {
    await page.goto("/waitlist");
    await page.getByRole("textbox", { name: /^Email/ }).fill("alex@example.com");
    await page.getByText("Yes, invite me to test it").click();
    await page.getByLabel("First name").fill("<b>Alex</b>");
    await page.getByRole("button", { name: "Join the waitlist" }).click();
    await expect(page.locator("form [role=alert]")).toContainText("name");
    await expect(page.getByLabel("First name")).toBeFocused();
    await page.getByLabel("First name").fill("Alex");
    await page.getByLabel("Why are you joining?").fill("Keeping classes in one place");
    await page.getByRole("button", { name: "Join the waitlist" }).click();
    await expect(page.getByRole("heading", { name: "You’re in, Alex." })).toBeFocused();
    await expect(page.getByRole("status")).toContainText("TestFlight beta");
  });

  test("choosing beta or launch is required", async ({ page }) => {
    await page.goto("/waitlist");
    await page.getByRole("textbox", { name: /^Email/ }).fill("alex@example.com");
    await page.getByRole("button", { name: "Join the waitlist" }).click();
    await expect(page.locator("form [role=alert]")).toContainText("test the beta, or wait for launch");
    await expect(page.getByLabel("Yes, invite me to test it")).toBeFocused();
    await page.getByText("No, just tell me at launch").click();
    await page.getByRole("button", { name: "Join the waitlist" }).click();
    const status = page.getByRole("status");
    await expect(status).toContainText("App Store launch");
    await expect(status).not.toContainText("TestFlight beta");
  });

  test("the preview shows the confirmation screen", async ({ page }) => {
    await page.goto("/waitlist");
    await page.getByRole("textbox", { name: /^Email/ }).fill("alex@example.com");
    await page.getByText("No, just tell me at launch").click();
    await page.getByRole("button", { name: "Join the waitlist" }).click();
    await expect(page.getByRole("heading", { name: "You’re on the list." })).toBeFocused();
    await page.getByRole("button", { name: "Use a different email" }).click();
    await expect(page.getByRole("textbox", { name: /^Email/ })).toBeVisible();
  });

  test("a forged unsubscribe link is refused and GET changes nothing", async ({ request }) => {
    const page = await request.get("/waitlist/unsubscribe?e=YUBleGFtcGxlLmNvbQ&t=" + "a".repeat(32));
    expect(page.status()).toBe(200);
    expect(await page.text()).toContain("This link doesn’t work.");
    expect((await request.get("/api/waitlist/unsubscribe")).status()).toBe(405);
  });

  test("no secrets in the page source", async ({ page }) => {
    await page.goto("/waitlist");
    const html = await page.content();
    for (const s of ["SECRET", "service_role", "RESEND_API_KEY", "RESEND_WAITLIST_SEGMENT_ID"]) expect(html).not.toContain(s);
    expect(html).not.toMatch(/re_[A-Za-z0-9]{8,}_/);
  });
});

test.describe("support inbox", () => {
  test("contact pages give the support address, not a personal one", async ({ page }) => {
    for (const path of ["/contact", "/support", "/data-deletion"]) {
      await page.goto(path);
      const html = await page.content();
      expect(html).toContain("support@getdayboard.app");
      expect(html).not.toContain("gmail.com");
    }
  });

  test("the forwarder refuses unsigned requests", async ({ request }) => {
    const res = await request.post("/api/support/inbound", { data: { type: "inbox.email.received", data: {} } });
    expect([401, 503]).toContain(res.status());
    expect((await request.get("/api/support/inbound")).status()).toBe(405);
  });
});

test.describe("security headers", () => {
  test("are set", async ({ request }) => {
    const res = await request.get("/");
    const h = res.headers();
    expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(h["x-content-type-options"]).toBe("nosniff");
    expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(h["x-powered-by"]).toBeUndefined();
  });
});
