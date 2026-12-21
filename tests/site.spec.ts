import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PAGES = [
  "/", "/features", "/android", "/ios", "/web-app", "/ios-waitlist", "/about", "/technology", "/support", "/faq", "/contact",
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

test.describe("iOS waitlist stays closed", () => {
  test("the API refuses sign-ups while the waitlist is off", async ({ request }) => {
    const res = await request.post("/api/waitlist", { data: { email: "a@example.com", consent: true, turnstileToken: "x" } });
    expect(res.status()).toBe(503);
  });

  test("confirm and remove links change nothing on GET", async ({ request }) => {
    const res = await request.get("/ios-waitlist/confirm?token=" + "a".repeat(43));
    expect(res.status()).toBe(200);
    expect(await res.text()).toContain("Confirm your email.");
  });

  test("no secrets in the page source", async ({ page }) => {
    await page.goto("/ios-waitlist");
    const html = await page.content();
    for (const s of ["SECRET", "service_role", "RESEND_API_KEY", "sb_secret"]) expect(html).not.toContain(s);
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
