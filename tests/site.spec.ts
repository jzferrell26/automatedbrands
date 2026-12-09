import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = ["/", "/ugc-content", "/web-design", "/work", "/how-it-works", "/contact", "/disclosure"];
const oldRoutes = ["/partners", "/partners/distribution", "/partners/opportunities", "/build-with-us"];
const droppedRoutes = ["/personas", "/waitlist"];
const safetyRoutes = ["/packages", "/pricing"];
const paidLink = "Paid link. AutomatedBrands earns a commission if you buy through it.";
const banned = /AutomatedRE|AutomatedLO|100\+ offices/;
const dash = /[\u2013\u2014]/;
const aiBadge = "AI-generated creator. Fictional character.";

async function fillBrief(page: Page) {
  await page.getByLabel("What do you need?").selectOption("Content");
  await page.getByLabel("Business name and website").fill("Example Company");
  await page.getByLabel("Your name", { exact: true }).fill("QA Test Person");
  await page.getByLabel("Email", { exact: true }).fill("qa@example.com");
  await page.getByLabel("Your main goal, in one sentence").fill("We want short labeled videos that match a new website.");
  await page.getByLabel("Are you comfortable with AI creators that are clearly labeled as AI?").selectOption("Yes");
  await page.getByLabel(/Yes, you can email me about this project/).check();
}

test("home is the We Build Brands agency landing", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  const response = await page.goto("/", { waitUntil: "networkidle" });
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("We Build Brands!");
  await expect(page.locator(".ai-label-strip")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Start a project" }).first()).toHaveAttribute("href", "/contact");
  await expect(page.getByRole("link", { name: "Get a brand audit" }).first()).toHaveAttribute("href", "/contact?service=audit");
  await expect(page.locator("main")).not.toContainText("Marcus");
  await expect(page.locator("main")).not.toContainText(paidLink);
  await expect(page.locator("main")).not.toContainText("free");
  for (const id of ["services", "selected-work", "how-it-works"]) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    await expect(page.locator(`#${id}`)).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test("AI badges, Maren on hold, and paid-link only on disclosure", async ({ page }) => {
  await page.goto("/ugc-content", { waitUntil: "networkidle" });
  await expect(page.locator("#ai-creators")).toBeVisible();
  const cards = page.locator("[data-creator-card]");
  await expect(cards).toHaveCount(4);
  for (const card of await cards.all()) {
    await expect(card.getByText(aiBadge, { exact: true })).toBeVisible();
  }
  await expect(page.locator('[data-creator="maren"]')).toContainText("On hold. Not active.");
  await expect(page.locator("main")).not.toContainText("Marcus");
  await page.goto("/");
  await expect(page.locator("main")).not.toContainText(paidLink);
  await expect(page.locator(".site-footer")).not.toContainText(paidLink);
  await page.goto("/disclosure");
  await expect(page.locator("main")).toContainText(paidLink);
});

test("old model and dropped routes permanently redirect", async ({ request, page }) => {
  for (const path of oldRoutes) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(308);
    const location = response.headers().location;
    expect(new URL(location, "http://127.0.0.1:3214").pathname, path).toBe("/");
  }
  const personas = await request.get("/personas", { maxRedirects: 0 });
  expect(personas.status()).toBe(308);
  expect(personas.headers().location).toContain("/ugc-content");
  expect(personas.headers().location).toContain("#ai-creators");
  for (const path of [...droppedRoutes.slice(1), ...safetyRoutes]) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(308);
    expect(new URL(response.headers().location, "http://127.0.0.1:3214").pathname, path).toBe("/contact");
  }
  await page.goto("/partners");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("We Build Brands!");
});

test("rendered copy has no banned brands, offices, prices, or dash characters", async ({ page }) => {
  const source = readFileSync("src/content/site.ts", "utf8");
  expect(source).not.toMatch(banned);
  expect(source).not.toMatch(dash);
  expect(source).not.toMatch(/COPY: pending Rio/);
  expect(source).not.toContain("[CONFIRM");
  expect(source).toContain("hiddenWork");
  expect(source).toContain("Momentum Builder App");
  expect(source).not.toMatch(/Zara Hair Studio|Ferrell Home Loans|zarahairstudio|ferrellhomeloans/i);
  for (const route of routes) {
    await page.goto(route, { waitUntil: "networkidle" });
    const html = await page.content();
    expect(html, route).not.toContain("[CONFIRM");
    const text = await page.locator("body").innerText();
    expect(text, route).not.toMatch(banned);
    expect(text, route).not.toMatch(dash);
    expect(text, route).not.toMatch(/\$/);
    expect(text, route).not.toContain("AutomatedRE");
    expect(text, route).not.toContain("AutomatedLO");
    expect(text, route).not.toMatch(/\bfree\b/i);
  }
});

test("open CONFIRM items stay in the ledger and block a main release", () => {
  const markdown = readFileSync("docs/confirm-items.md", "utf8");
  expect(markdown).toContain("## Open");
  const preview = spawnSync(process.execPath, ["scripts/confirm-gate.mjs"], { encoding: "utf8" });
  expect(preview.status, preview.stderr || preview.stdout).toBe(0);
  const result = JSON.parse(preview.stdout);
  const onMain = process.env.GITHUB_REF === "refs/heads/main";
  const enforced = spawnSync(process.execPath, ["scripts/confirm-gate.mjs", "--enforce"], { encoding: "utf8" });
  if (onMain) {
    expect(result.open, "Close every open item in docs/confirm-items.md before merging to main").toBe(0);
    expect(enforced.status, enforced.stderr || enforced.stdout).toBe(0);
  } else if (result.open > 0) {
    expect(enforced.status, "The main release gate must fail while CONFIRM items remain open").not.toBe(0);
  }
});

test("the Spotlight logo and tokens stay consistent", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator(".site-header .brand-mark")).toHaveCount(0);
  await expect(page.locator(".site-header .brand-wordmark")).toHaveCount(1);
  await expect(page.locator(".site-header .brand-wordmark")).toHaveAttribute("src", "/brand/wordmark-light.svg");
  const colors = await page.evaluate(() => {
    const css = getComputedStyle(document.documentElement);
    return [
      css.getPropertyValue("--color-primary").trim(),
      css.getPropertyValue("--color-secondary").trim(),
      css.getPropertyValue("--color-background").trim(),
    ];
  });
  expect(colors.map(value => value.toLowerCase())).toEqual(["#1f2a8a", "#f2542d", "#faf7f2"]);
});

test("mobile navigation closes and works across routes", async ({ page }, info) => {
  test.skip(info.project.name === "desktop", "Only relevant at mobile sizes.");
  await page.goto("/contact");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.click();
  await expect(page.locator(".menu-toggle")).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Content" }).click();
  await expect(page).toHaveURL(/\/ugc-content$/);
  await expect(page.locator(".menu-toggle")).toHaveAttribute("aria-expanded", "false");
  await page.locator(".menu-toggle").click();
  await page.keyboard.press("Escape");
  await expect(page.locator(".menu-toggle")).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator(".menu-toggle")).toBeFocused();
});

test("the AI creators heading lands below the sticky header", async ({ page }) => {
  await page.goto("/ugc-content#ai-creators");
  await page.locator("#creators-title").scrollIntoViewIfNeeded();
  await expect.poll(() => page.evaluate(() => {
    const heading = document.querySelector("#creators-title")!.getBoundingClientRect();
    const header = document.querySelector(".site-header")!.getBoundingClientRect();
    return heading.top >= header.bottom - 1 && heading.top < innerHeight;
  })).toBe(true);
});

test("/contact prepares an email-draft brief without submitting data", async ({ page }) => {
  await page.goto("/contact", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Prepare my email" }).click();
  expect(await page.getByLabel("Your name").evaluate((i: HTMLInputElement) => i.validity.valueMissing)).toBe(true);
  await fillBrief(page);
  const submissions: string[] = [];
  page.on("request", req => {
    if (req.method() === "POST" || req.url().includes("QA%20Test") || req.url().includes("QA+Test")) submissions.push(req.url());
  });
  await page.getByRole("button", { name: "Prepare my email" }).click();
  await expect(page.getByRole("status").filter({ hasText: "Your message is ready, QA." })).toBeVisible();
  const href = await page.getByRole("link", { name: "Open email draft" }).getAttribute("href");
  expect(href).toMatch(/^mailto:jonathan@jonathanferrell.com\?/);
  expect(new URL(href!).searchParams.get("subject")).toBe("AutomatedBrands project brief");
  expect(new URL(href!).searchParams.get("body")).toContain("QA Test Person");
  expect(new URL(href!).searchParams.get("body")).toContain("Example Company");
  expect(submissions).toEqual([]);
  const calendarLink = page.getByRole("link", { name: "Book a call" });
  await expect(calendarLink).toHaveAttribute("href", "/contact#project-form");
  await expect(page.locator("#project-form")).not.toContainText("budget");
});

test("brand audit CTA presets the service picker", async ({ page }) => {
  await page.goto("/contact?service=audit");
  await expect(page.getByLabel("What do you need?")).toHaveValue("Brand audit");
});

test("/work shows only jonathanferrell.com", async ({ page }) => {
  await page.goto("/work", { waitUntil: "networkidle" });
  await expect(page.locator("[data-work-card]")).toHaveCount(1);
  await expect(page.locator("main")).toContainText("jonathanferrell.com");
  await expect(page.locator("main")).not.toContainText("Cuantico");
  await expect(page.locator("main")).not.toContainText("Momentum Builder");
  await expect(page.locator("main")).not.toContainText("DSCR");
  await expect(page.locator("main")).not.toContainText("Zara");
  await expect(page.locator("main")).not.toContainText("Ferrell Home Loans");
});

test("whitespace-only input is rejected and the copy fallback is clear", async ({ page }) => {
  await page.goto("/contact");
  await fillBrief(page);
  await page.getByLabel("Your name").fill("    ");
  await page.getByRole("button", { name: "Prepare my email" }).click();
  await expect(page.locator(".inquiry-form").getByRole("alert")).toContainText("Add your name.");
  await page.getByLabel("Your name").fill("QA Test Person");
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
  await page.goto("/contact");
  await fillBrief(page);
  await page.getByRole("button", { name: "Prepare my email" }).click();
  const result = await new AxeBuilder({ page }).include(".inquiry-form").withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(result.violations).toEqual([]);
});

test("reduced motion, skip-link activation still work", async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const values = await page.locator(".page-hero h1").evaluateAll(elements => elements.map(e => getComputedStyle(e).animationName));
  expect(values.every(value => value === "none")).toBe(true);
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
  if (info.project.name === "webkit") await page.getByRole("link", { name: "Skip to content" }).focus();
  else await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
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
  for (const route of [...oldRoutes, ...droppedRoutes]) expect(sitemapText).not.toContain(route);
  const missing = await page.goto("/not-a-real-page");
  expect(missing?.status()).toBe(404);
  await page.getByRole("link", { name: "Go to the home page" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("We Build Brands!");
});

test("content and direct email remain available without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("We Build Brands!");
    await expect(page.getByRole("navigation", { name: "Navigation without JavaScript" })).toBeVisible();
    await page.goto("/contact");
    await expect(page.locator(".inquiry-form form")).toBeHidden();
    await expect(page.getByRole("link", { name: "Prepare my email" })).toHaveAttribute("href", /^mailto:jonathan@jonathanferrell.com/);
  } finally { await context.close(); }
});
