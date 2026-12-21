#!/usr/bin/env node
// @ts-check
/**
 * Captures the IoT Breeze screenshots that the docs ask for.
 *
 * Every <Screenshot page id route state alt /> in docs/ is one shot. For each one this script
 * opens the route in IoT Breeze at 1920×1200 (scale 2), in light and dark, and writes
 * static/img/screens/<page>/<id>.<lang>.<theme>.png. Captured keys go into
 * src/data/screenshots.json, which switches the placeholder to the picture.
 *
 * What it cannot know from the MDX lives in scripts/screenshots/shots.json:
 *   - "params": values for route parameters, global (":id" is too vague to be global, so
 *     prefer per-shot) or per shot key ("automate/threshold-alert/01-rule-canvas").
 *   - "steps": per shot key, actions that bring the screen into the described `state`:
 *       { "click": "Button text" } | { "clickSelector": "css" } | { "fill": ["css", "text"] }
 *       | { "press": "Escape" } | { "wait": 500 } | { "waitFor": "text" } | { "hover": "css" }
 *       | { "role": ["button", "Accessible name"] } | { "scroll": "Text to bring into view" }
 *   - "clips": per shot key, a CSS selector; only that element is captured (a dialog, panel or widget).
 * A shot that needs more than these steps has a script at scripts/screenshots/steps/<page>/<id>.js: the body of
 * an async function that gets the Playwright page `p` and `lang`, and brings the screen into its state.
 * It runs after the steps. Write locators by role or CSS, not by English text, where the German page differs.
 *
 * Usage:
 *   IOTBREEZE_URL=https://iotbreeze.example IOTBREEZE_EMAIL=… IOTBREEZE_PASSWORD=… \
 *     node scripts/screenshots/capture.mjs [--only <prefix>[,<prefix>…]] [--lang en] [--theme light|dark] [--list]
 *
 * SCREENSHOT_FORBIDDEN_TEXT=name,other.domain makes a shot fail when its screen contains one of the words
 * (case-insensitive): set it to the real people and companies that must not appear in a published picture.
 *
 * Periscope's own web UI (routes /ui…) runs on the box, not in IoT Breeze. Set PERISCOPE_UI_URL (e.g.
 * http://127.0.0.1:8400) to a running agent whose [server.auth] signs in the same account, and those shots are
 * captured from it, in English only (the UI has no German), light and dark by the browser's color scheme.
 *
 * --list prints every shot with what is missing (params or steps) and captures nothing.
 * Use a demo tenant with realistic, non-customer data: the pictures are published.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const DOCS = path.join(ROOT, "docs");
const OUT = path.join(ROOT, "static/img/screens");
const AVAILABLE = path.join(ROOT, "src/data/screenshots.json");
/** CSS size (file size / 2) of every captured picture, by the same keys: the page shows a crop at its real size. */
const SIZES = path.join(ROOT, "src/data/screenshot-sizes.json");
const CONFIG = path.join(ROOT, "scripts/screenshots/shots.json");
const STEPS = path.join(ROOT, "scripts/screenshots/steps");

const args = process.argv.slice(2);
const arg = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const only = arg("--only");
const lang = arg("--lang") ?? "en";
const listOnly = args.includes("--list");
// --theme light|dark runs one pass only, e.g. to finish a run that stopped in the dark pass.
const onlyTheme = arg("--theme");

/** @param {string} dir @returns {string[]} */
const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : /\.mdx$/.test(e.name) ? [p] : [];
  });

/** All <Screenshot … /> elements with string props. */
function findShots() {
  const shots = [];
  for (const file of walk(DOCS)) {
    const src = fs.readFileSync(file, "utf8");
    for (const m of src.matchAll(/<Screenshot\b([\s\S]*?)\/>/g)) {
      /** @type {Record<string, string>} */
      const props = {};
      for (const p of m[1].matchAll(/(\w+)=(?:"([^"]*)"|\{"([^"]*)"\}|'([^']*)')/g)) {
        props[p[1]] = p[2] ?? p[3] ?? p[4];
      }
      if (!props.page || !props.id || !props.route) continue;
      shots.push({ key: `${props.page}/${props.id}`, file: path.relative(ROOT, file), ...props });
    }
  }
  return shots;
}

const config = fs.existsSync(CONFIG) ? JSON.parse(fs.readFileSync(CONFIG, "utf8")) : {};
const params = config.params ?? {};
const steps = config.steps ?? {};
/** Per shot key, a CSS selector: capture only that element (a widget) instead of the viewport. */
const clips = config.clips ?? {};

/** Fills :params in a route from the shot's own params, then the global ones. */
function resolveRoute(shot) {
  const own = params[shot.key] ?? {};
  const global = Object.fromEntries(Object.entries(params).filter(([, v]) => typeof v === "string"));
  const route = shot.route.replace(/:(\w+)/g, (all, name) => own[name] ?? global[`:${name}`] ?? all);
  return { route, missing: [...route.matchAll(/:(\w+)/g)].map((m) => m[1]) };
}

const shots = findShots().filter((s) => !only || only.split(",").some((o) => s.key.startsWith(o)));

if (listOnly) {
  for (const s of shots) {
    const { route, missing } = resolveRoute(s);
    const scripted = fs.existsSync(path.join(STEPS, `${s.key}.js`));
    const notes = [missing.length ? `needs params ${missing.join(", ")}` : "", s.state && !steps[s.key] && !scripted ? "state without steps" : ""]
      .filter(Boolean)
      .join("; ");
    console.log(`${s.key}\t${route}${notes ? `\t(${notes})` : ""}`);
  }
  console.log(`\n${shots.length} shots`);
  process.exit(0);
}

const base = process.env.IOTBREEZE_URL?.replace(/\/$/, "");
/** Comma-separated words (real names, company domains) that must never appear in a picture. */
const forbidden = (process.env.SCREENSHOT_FORBIDDEN_TEXT ?? "").split(",").map((w) => w.trim().toLowerCase()).filter(Boolean);
const email = process.env.IOTBREEZE_EMAIL;
const password = process.env.IOTBREEZE_PASSWORD;
if (!base || !email || !password) {
  console.error("Set IOTBREEZE_URL, IOTBREEZE_EMAIL and IOTBREEZE_PASSWORD.");
  process.exit(1);
}

/** A running Periscope agent's web UI, for the /ui… shots; unset, they are skipped. */
const boxUrl = process.env.PERISCOPE_UI_URL?.replace(/\/$/, "");

/** Signs in to the Periscope web UI (its own form; [server.auth] checks the account at the identity directory). */
async function openBox(theme) {
  const context = await browser.newContext({ viewport: { width: 1920, height: 1200 }, deviceScaleFactor: 2, colorScheme: theme, locale: "en", bypassCSP: true });
  const page = await context.newPage();
  await page.goto(`${boxUrl}/ui`, { waitUntil: "load" });
  if (await page.locator("#email").isVisible().catch(() => false)) {
    await page.locator("#email").fill(email);
    await page.locator("#password").fill(password);
    await page.locator("#password").press("Enter");
    await page.waitForURL((url) => !url.pathname.includes("/login"), { timeout: 30_000 });
  }
  return page;
}

/** Hides anything that only shows in development or would date the picture. */
const HIDE_CSS = `
  nextjs-portal, [data-nextjs-toast], [data-nextjs-dev-tools-button], #__next-build-watcher { display: none !important; }
  [data-sonner-toaster], [data-sonner-toast] { display: none !important; }
  *, *::before, *::after { caret-color: transparent !important; transition: none !important; animation-duration: 0s !important; }
`;

async function runStep(page, step) {
  if (step.click) await page.getByText(step.click, { exact: true }).first().click();
  else if (step.role) await page.getByRole(step.role[0], { name: step.role[1], exact: true }).first().click();
  else if (step.scroll) await page.getByText(step.scroll, { exact: true }).first().scrollIntoViewIfNeeded();
  else if (step.clickSelector) await page.locator(step.clickSelector).first().click();
  else if (step.fill) await page.locator(step.fill[0]).first().fill(step.fill[1]);
  else if (step.press) await page.keyboard.press(step.press);
  else if (step.hover) await page.locator(step.hover).first().hover();
  else if (step.waitFor) await page.getByText(step.waitFor).first().waitFor();
  else if (step.wait) await page.waitForTimeout(step.wait);
}

/** A guided tour opens on a first visit; closing it records it as seen for this account. */
async function closeTour(page) {
  const close = page.locator('[data-testid="guided-tour-close"]');
  for (let i = 0; i < 3 && (await close.isVisible().catch(() => false)); i++) {
    await close.click();
    await page.waitForTimeout(400);
  }
}

const browser = await chromium.launch();
const available = new Set(JSON.parse(fs.readFileSync(AVAILABLE, "utf8")));
const sizes = fs.existsSync(SIZES) ? JSON.parse(fs.readFileSync(SIZES, "utf8")) : {};
const skipped = [];
const failed = [];
let signedIn; // storage state of the first sign-in, reused by the dark pass

for (const theme of /** @type {const} */ (["light", "dark"]).filter((t) => !onlyTheme || t === onlyTheme)) {
  const context = await browser.newContext({ viewport: { width: 1920, height: 1200 }, deviceScaleFactor: 2, colorScheme: theme, locale: lang, storageState: signedIn });
  const page = await context.newPage();
  let token = "";
  page.on("request", (r) => {
    const auth = r.headers().authorization;
    if (auth?.startsWith("Bearer ") && r.url().includes("/ocb/")) token = auth;
  });

  // Sign in on the identity directory's two-step form (the app redirects there). The
  // directory is sometimes slow to answer, so try up to three times.
  for (let attempt = 1; !signedIn; attempt++) {
    try {
      await page.goto(`${base}/`);
      // An earlier attempt may have signed in and only timed out afterwards: then the app opens.
      const form = await page.locator("#email").waitFor({ timeout: 30_000 }).then(() => true, () => false);
      if (!form && new URL(page.url()).hostname === new URL(base).hostname) {
        signedIn = await context.storageState();
        break;
      }
      // Enter submits each step, whatever language the form shows.
      await page.locator("#email").fill(email);
      await page.locator("#email").press("Enter");
      await page.locator("#password").fill(password);
      await page.locator("#password").press("Enter");
      await page.waitForURL((url) => url.hostname === new URL(base).hostname && !url.pathname.startsWith("/api/auth"), { timeout: 60_000, waitUntil: "commit" });
      signedIn = await context.storageState();
    } catch (error) {
      if (attempt === 3) throw error;
      console.log(`Sign-in attempt ${attempt} failed (${String(error.message).split("\n")[0]}), trying again.`);
    }
  }
  if (!token) await page.goto(`${base}/`, { waitUntil: "load" });
  // IoT Breeze keeps the color mode in its settings cookie (t=l|d); a tenant default would
  // otherwise win over the browser's color scheme. Set it before any page renders.
  const host = new URL(base).hostname;
  await context.addCookies([{ name: "userSettings", value: `v=1&t=${theme[0]}`, domain: host, path: "/" }]);
  // The account's saved theme (user setting ui.theme) wins over the cookie: save this pass's theme.
  await page.waitForLoadState("networkidle", { timeout: 20_000 }).catch(() => {});
  if (!token) await page.waitForTimeout(5000);
  const saved = await page.evaluate(
    async ([url, auth, value]) => (await fetch(url, { method: "PUT", headers: { authorization: auth, "content-type": "application/json" }, body: JSON.stringify({ value: { value } }) })).status,
    [`${base}/ocb/rest/v2/users/me/settings/ui.theme`, token, theme],
  );
  if (saved >= 300) throw new Error(`Could not save the ${theme} theme (HTTP ${saved}).`);

  const mainPage = page;
  /** @type {import("playwright").Page | undefined} */
  let boxPage;
  for (const shot of shots) {
    const { route, missing } = resolveRoute(shot);
    if (missing.length) {
      if (theme === "light") skipped.push(`${shot.key}: needs ${missing.join(", ")}`);
      continue;
    }
    // Periscope's own web UI (/ui…) runs on the box, not in IoT Breeze (PERISCOPE_UI_URL).
    const onBox = route.startsWith("/ui");
    if (onBox && (!boxUrl || lang !== "en")) {
      if (theme === "light") skipped.push(`${shot.key}: Periscope web UI, ${boxUrl ? "English only" : "set PERISCOPE_UI_URL to a running agent"}`);
      continue;
    }
    try {
      boxPage ??= onBox ? await openBox(theme) : undefined;
      const page = onBox ? /** @type {import("playwright").Page} */ (boxPage) : mainPage;
      // Pages with live values or streams never go fully idle: wait for load, then idle or 15 s.
      await page.goto(onBox ? `${boxUrl}${route}` : `${base}/${lang}${route}`, { waitUntil: "load", timeout: 60_000 });
      await page.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => {});
      await page.addStyleTag({ content: HIDE_CSS });
      // Map tiles keep loading after network idle.
      if (await page.locator(".mapboxgl-canvas").count()) await page.waitForTimeout(2500);
      await closeTour(page);
      for (const step of steps[shot.key] ?? []) await runStep(page, step);
      const script = path.join(STEPS, `${shot.key}.js`);
      let scripted;
      if (fs.existsSync(script)) {
        const body = fs.readFileSync(script, "utf8");
        scripted = await new Function("p", "lang", `return (async () => {\n${body}\n})()`)(page, lang);
      }
      await page.waitForTimeout(600);
      await closeTour(page);
      // Park the pointer where it hovers nothing, unless a step hovered on purpose
      // (a step script says so by returning { hover: true }).
      if (!scripted?.hover && !(steps[shot.key] ?? []).some((s) => s.hover)) await page.mouse.move(1919, 1199);
      // A published picture must not show a real person: refuse a shot whose screen names one.
      const text = await page.evaluate(() => document.body.innerText + " " + [...document.querySelectorAll("input,textarea")].map((e) => e.value).join(" "));
      // Whole words only: "Hinz" must not match the German "hinzufügen".
      const named = forbidden.find((word) => new RegExp(`(?<![\\p{L}\\p{N}])${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\p{N}])`, "iu").test(text));
      if (named) throw new Error(`screen shows forbidden text "${named}" (SCREENSHOT_FORBIDDEN_TEXT)`);
      const file = path.join(OUT, shot.page, `${shot.id}.${lang}.${theme}.png`);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      const clip = clips[shot.key];
      if (clip) {
        // A widget renders skeletons until its data arrives: wait (up to 30 s) until none is left.
        const el = page.locator(clip).first();
        // Widgets below the fold load only once they are in view.
        await el.scrollIntoViewIfNeeded().catch(() => {});
        await page.waitForTimeout(1500);
        await el.locator('[data-slot="skeleton"]').first().waitFor({ state: "detached", timeout: 30_000 }).catch(() => {});
        await page.waitForTimeout(800);
        await el.screenshot({ path: file });
      }
      else await page.screenshot({ path: file });
      const box = clip ? await page.locator(clip).first().boundingBox() : null;
      const listed = lang === "en" ? shot.key : `${lang}:${shot.key}`;
      sizes[listed] = box ? [Math.round(box.width), Math.round(box.height)] : [1920, 1200];
      if (theme === "dark") available.add(listed);
      console.log(`✓ ${shot.key} (${theme})`);
    } catch (error) {
      failed.push(`${shot.key} (${theme}): ${error instanceof Error ? error.message.split("\n")[0] : error}`);
    }
  }
  await boxPage?.context().close();
  await context.close();
}
await browser.close();

fs.writeFileSync(AVAILABLE, `${JSON.stringify([...available].sort(), null, 2)}\n`);
fs.writeFileSync(SIZES, `${JSON.stringify(Object.fromEntries(Object.entries(sizes).sort()), null, 2)}\n`);
if (skipped.length) console.log(`\nSkipped (add params to shots.json):\n  ${skipped.join("\n  ")}`);
if (failed.length) console.log(`\nFailed:\n  ${failed.join("\n  ")}`);
console.log(`\n${available.size} screenshots available.`);
