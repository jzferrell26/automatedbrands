import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = ["/", "/personas", "/waitlist", "/disclosure"];
const oldRoutes = ["/partners", "/partners/distribution", "/partners/opportunities", "/build-with-us"];
const paidLink = "Paid link. AutomatedBrands earns a commission if you buy through it.";
const banned = /AutomatedRE|AutomatedLO|100\+ offices/;
const dash = /[\u2013\u2014]/;

async function fillWaitlist(page: Page) {
  await page.getByLabel("First name").fill("QA Test Person");
  await page.getByLabel("Email", { exact: true }).fill("qa@example.com");
  await page.getByLabel("What kind of business do you run?").selectOption("Agency or consultancy");
  await page.getByLabel(/Yes, email me about the Persona Kit/).check();
}

async function fillInquiry(page: Page) {
  await page.getByLabel("Your name", { exact: true }).fill("QA Test Person");
  await page.getByLabel("Work email").fill("qa@example.com");
  await page.getByLabel("Business name or website (optional)").fill("Example Company");
  await page.getByLabel("What kind of business is it?").selectOption("Software or online tool");
  await page.getByLabel("What would you want an AI host to explain?").fill("We want short explainer videos about our onboarding process for new customers.");
  await page.getByLabel(/Yes, email me about this/).check();
}

test("home is a labeled AI host landing, not a parent-company brand family", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  const response = await page.goto("/", { waitUntil: "networkidle" });
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("AI hosts. Labeled AI. Every single time.");
  await expect(page.locator(".ai-label-strip")).toContainText("Every host on this site is AI-generated. Not a real person. Always labeled.");
  await expect(page.getByRole("link", { name: "Join the Persona Kit waitlist" }).first()).toHaveAttribute("href", "/waitlist");
  await expect(page.locator("[data-persona-card]")).toHaveCount(4);
  await expect(page.locator("main")).not.toContainText("Marcus");
  await expect(page.locator("main")).not.toContainText("Event Beast");
  await expect(page.locator("main form, .company-hero img")).toHaveCount(1);
  for (const id of ["what-we-make", "personas", "how-it-works", "waitlist-cta", "business", "disclosure", "faq"]) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    await expect(page.locator(`#${id}`)).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test("persona cards, Maren pending, AI badges, and paid-link disclosure are in place", async ({ page }) => {
  for (const route of ["/", "/personas"]) {
    await page.goto(route, { waitUntil: "networkidle" });
    const cards = page.locator("[data-persona-card]");
    await expect(cards).toHaveCount(4);
    for (const card of await cards.all()) {
      await expect(card.getByText("AI-generated host. Not a real person.", { exact: true })).toBeVisible();
    }
    await expect(page.locator('[data-persona="maren"]')).toContainText("Pending. Not active.");
    await expect(page.locator("main")).not.toContainText("Marcus");
  }
  await page.goto("/");
  await expect(page.locator("main")).toContainText(paidLink);
  await page.goto("/disclosure");
  await expect(page.locator("main")).toContainText(paidLink);
});

test("old model routes permanently redirect home", async ({ request, page }) => {
  for (const path of oldRoutes) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(308);
    const location = response.headers().location;
    expect(new URL(location, "http://127.0.0.1:3214").pathname, path).toBe("/");
  }
  await page.goto("/partners");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("AI hosts. Labeled AI. Every single time.");
});

test("rendered copy has no banned brands, offices, prices, or dash characters", async ({ page }) => {
  const source = readFileSync("src/content/site.ts", "utf8");
  expect(source).not.toMatch(banned);
  expect(source).not.toMatch(dash);
  expect(source).not.toMatch(/COPY: pending Rio/);
  for (const route of routes) {
    await page.goto(route, { waitUntil: "networkidle" });
    const text = await page.locator("body").innerText();
    expect(text, route).not.toMatch(banned);
    expect(text, route).not.toMatch(dash);
    expect(text, route).not.toMatch(/\$/);
    expect(text, route).not.toContain("AutomatedRE");
    expect(text, route).not.toContain("AutomatedLO");
  }
});

test("the approved logo stays consistent", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  for (const image of await page.locator("main img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0), {
      timeout: 15000, message: `Image did not load: ${await image.getAttribute("alt")}`,
    }).toBe(true);
  }
  const ids = await page.locator("svg linearGradient").evaluateAll(elements => elements.map(e => e.id));
  expect(new Set(ids).size).toBe(ids.length);
  const mark = await page.locator(".site-header .brand-mark > path").evaluateAll(paths => paths.map(p => p.getAttribute("d")));
  expect(mark).toEqual(["M44 7h18l31 72H72L44 7Z", "M7 79 44 7h18L28 79H7Z", "M42 59h22l9 20H32l10-20Z"]);
  const colors = await page.evaluate(() => {
    const css = getComputedStyle(document.documentElement);
    return [css.getPropertyValue("--ice").trim(), css.getPropertyValue("--steel").trim()];
  });
  expect(colors).toEqual(["#78d8ff", "#c4cdd8"]);
});

test("mobile navigation closes and works across routes", async ({ page }, info) => {
  test.skip(info.project.name === "desktop", "Only relevant at mobile sizes.");
  await page.goto("/waitlist");
  const toggle = page.getByRole("button", { name: "Open navigation" });
  await toggle.click();
  await expect(page.locator(".menu-toggle")).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "AI hosts" }).click();
  await expect(page).toHaveURL(/\/personas$/);
  await expect(page.locator(".menu-toggle")).toHaveAttribute("aria-expanded", "false");
  await page.locator(".menu-toggle").click();
  await page.keyboard.press("Escape");
  await expect(page.locator(".menu-toggle")).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator(".menu-toggle")).toBeFocused();
});

test("the personas heading lands below the sticky header", async ({ page }) => {
  await page.goto("/");
  await page.locator("#personas-title").scrollIntoViewIfNeeded();
  await expect.poll(() => page.evaluate(() => {
    const heading = document.querySelector("#personas-title")!.getBoundingClientRect();
    const header = document.querySelector(".site-header")!.getBoundingClientRect();
    return heading.top >= header.bottom - 1 && heading.top < innerHeight;
  })).toBe(true);
});

test("/waitlist prepares an email-draft waitlist note without submitting data", async ({ page }) => {
  await page.goto("/waitlist", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Prepare my email" }).click();
  expect(await page.getByLabel("First name").evaluate((i: HTMLInputElement) => i.validity.valueMissing)).toBe(true);
  await fillWaitlist(page);
  const submissions: string[] = [];
  page.on("request", req => {
    if (req.method() === "POST" || req.url().includes("QA%20Test") || req.url().includes("QA+Test")) submissions.push(req.url());
  });
  await page.getByRole("button", { name: "Prepare my email" }).click();
  await expect(page.getByRole("status").filter({ hasText: "Your message is ready, QA." })).toBeVisible();
  const href = await page.getByRole("link", { name: "Open email draft" }).getAttribute("href");
  expect(href).toMatch(/^mailto:jonathan@jonathanferrell.com\?/);
  expect(new URL(href!).searchParams.get("subject")).toBe("AutomatedBrands waitlist");
  expect(new URL(href!).searchParams.get("body")).toContain("QA Test Person");
  expect(new URL(href!).searchParams.get("body")).not.toContain("Example Company");
  expect(submissions).toEqual([]);
});

test("home inquiry prepares an email draft for a persona team", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.locator("#business").scrollIntoViewIfNeeded();
  await fillInquiry(page);
  await page.locator("#business-form").getByRole("button", { name: "Prepare my email" }).click();
  await expect(page.getByRole("status").filter({ hasText: "Your message is ready, QA." })).toBeVisible();
  const href = await page.locator("#business-form").getByRole("link", { name: "Open email draft" }).getAttribute("href");
  expect(new URL(href!).searchParams.get("subject")).toBe("AutomatedBrands persona team inquiry");
  expect(new URL(href!).searchParams.get("body")).toContain("Example Company");
});

test("whitespace-only input is rejected and the copy fallback is clear", async ({ page }) => {
  await page.goto("/waitlist");
  await fillWaitlist(page);
  await page.getByLabel("First name").fill("    ");
  await page.getByRole("button", { name: "Prepare my email" }).click();
  await expect(page.locator(".inquiry-form").getByRole("alert")).toContainText("Add your first name.");
  await page.getByLabel("First name").fill("QA Test Person");
  await page.getByRole("button", { name: "Prepare my email" }).click();
  await expect(page.getByRole("status").filter({ hasText: "Nothing has been sent" })).toBeVisible();
});

test("every public route has a unique heading and correct canonical metadata", async ({ page }) => {
  const titles = new Set<string>();
  for (const route of routes) {
    const response = await page.goto(route, { waitUntil: "networkidle" });
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.locator("main")).toHaveCount(1);
    const title = await page.title();
    expect(title).toContain("AutomatedBrands");
    titles.add(title);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(new URL(canonical!).pathname).toBe(route);
    const ogUrl = await page.locator('meta[property="og:url"]').getAttribute("content");
    expect(new URL(ogUrl!).pathname).toBe(route);
  }
  expect(titles.size).toBe(routes.length);
});

test("no horizontal overflow on every route at phone, tablet, and desktop sizes", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "One engine sweeps viewport sizes.");
  test.setTimeout(90000);
  for (const width of [320, 390, 820, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route, { waitUntil: "networkidle" });
      const dimensions = await page.evaluate(() => ({ viewport: innerWidth, content: document.documentElement.scrollWidth }));
      expect(dimensions.content, `${route} overflows at ${width}px`).toBeLessThanOrEqual(dimensions.viewport + 1);
    }
  }
});

test("automated accessibility checks pass across all routes and review state", async ({ page }) => {
  test.setTimeout(90000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of routes) {
    await page.goto(route, { waitUntil: "networkidle" });
    const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    expect(result.violations.map(v => ({ rule: v.id, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) })), route).toEqual([]);
  }
  await page.goto("/waitlist");
  await fillWaitlist(page);
  await page.getByRole("button", { name: "Prepare my email" }).click();
  const result = await new AxeBuilder({ page }).include(".inquiry-form").withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(result.violations).toEqual([]);
});

test("reduced motion, skip-link activation, and FAQ schema still work", async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const values = await page.locator(".company-hero h1, .hero-lower").evaluateAll(elements => elements.map(e => getComputedStyle(e).animationName));
  expect(values.every(value => value === "none")).toBe(true);
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
  if (info.project.name === "webkit") await page.getByRole("link", { name: "Skip to content" }).focus();
  else await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const faq = await page.locator('script[type="application/ld+json"]').textContent();
  expect(faq).toContain("FAQPage");
  expect(faq).toContain("What is AutomatedBrands?");
});

test("social image, icons, sitemap, security headers, and branded 404 are served", async ({ page, request }) => {
  const response = await page.goto("/");
  expect(response?.headers()["x-content-type-options"]).toBe("nosniff");
  expect(response?.headers()["x-frame-options"]).toBe("SAMEORIGIN");
  const og = await page.locator('meta[property="og:image"]').getAttribute("content");
  const image = await request.get(new URL(og!).pathname);
  expect(image.status()).toBe(200);
  expect(image.headers()["content-type"]).toContain("image/png");
  for (const path of ["/favicon.ico", "/apple-icon.png", "/robots.txt"]) expect((await request.get(path)).status()).toBe(200);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const sitemapText = await sitemap.text();
  for (const route of routes.slice(1)) expect(sitemapText).toContain(route);
  for (const route of oldRoutes) expect(sitemapText).not.toContain(route);
  const missing = await page.goto("/not-a-real-page");
  expect(missing?.status()).toBe(404);
  await page.getByRole("link", { name: "Go to the home page" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("AI hosts. Labeled AI.");
});

test("content and direct email remain available without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("AI hosts. Labeled AI.");
    await expect(page.getByRole("navigation", { name: "Navigation without JavaScript" })).toBeVisible();
    await page.goto("/waitlist");
    await expect(page.locator(".inquiry-form form")).toBeHidden();
    await expect(page.getByRole("link", { name: "Prepare my email" })).toHaveAttribute("href", /^mailto:jonathan@jonathanferrell.com/);
  } finally { await context.close(); }
});
