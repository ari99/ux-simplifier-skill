#!/usr/bin/env node
// UI gate capture: screenshots + deterministic checks for one or more routes.
// Canonical path: ~/.cursor/skills/ux-simplifier/scripts/capture.mjs
// Compatibility wrapper: ~/.cursor/skills/lean-ui-gate/scripts/capture.mjs
//
// Usage:
//   node capture.mjs --route / --route /workspaces/<id>/dashboard \
//     [--base http://localhost:3000] [--api http://localhost:3001] \
//     [--login owner@local.test:Seed-Local-Atlas-2026!] \
//     [--views customer,staff] [--tabs] [--inventory] [--state "Empty form errors=form button[type=submit]"] \
//     [--flow "Pick then confirm=main .plan-card -> main .confirm-open"] \
//     [--out docs/ui/review/artifacts/<date>] [--click "<css selector>"] \
//     [--widths 375,1440] [--schemes light,dark] [--axe node_modules/axe-core/axe.min.js]
// With multiple routes, use --state-for "/route::name=selector",
// --flow-for "/route::name=step1 -> step2", and --click-for "/route::selector".
//
// Views: signed-in runs capture the customer view by default. Add --views staff
// when a hidden staff page is itself the change, or when the user asked to cover
// staff pages. Do not add staff view for a customer-page change that also touched
// a hidden file. Signed-out runs use the "public" view.
// The account's original Show hidden pages setting is restored at the end.
//
// Theme: ordinary runs capture the light theme. Add --schemes light,dark for a CSS or
// theme change.
//
// States: --tabs or --inventory captures extra enabled tabs in <main> once, at the
// widest size and first scheme. --no-tabs disables them. Locked or disabled tabs are skipped.
// Each --state "<name>=<css selector>" reloads the page, clicks the selector and captures the
// result (open a dialog, submit an empty form to show errors). Never pass a selector for
// payment, launch, send or delete buttons. --inventory prints closed-panel leads; omit it on a
// scoped visual change.
//
// Writes <out>/<slug>-<view>-<width>-<scheme>[-<state>].png and <out>/<slug>.checks.json, and
// prints a Markdown table per route. Exit code 1 when any deterministic check fails.

import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir, tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const LIMITS = {
  introWords: 25,
  filledButtonsAboveFold: 1,
  visibleFormFields: 7,
  controlsAboveFold: 12,
  consoleErrors: 0,
  failedRequests: 0,
  contrastViolations: 0,
  clickFeedbackMs: 100,
};

const MAX_TAB_STATES = 8;
const CLICK_TIMEOUT_MS = 3000;
const PRODUCT_ACCESS_PATH = "/auth/deferred-features";
const SIGNED_IN_VIEWS = ["customer", "staff"];

function splitRouteOption(flag, value) {
  const separator = value.indexOf("::");
  if (separator <= 0 || !value.slice(separator + 2).trim()) {
    throw new Error(`${flag} needs "<route>::<value>", got ${value}`);
  }
  return { route: value.slice(0, separator), value: value.slice(separator + 2).trim() };
}

export function parseArgs(argv) {
  const options = {
    routes: [],
    base: "http://localhost:3000",
    api: "http://localhost:3001",
    login: null,
    out: null,
    clicks: [],
    widths: [375, 1440],
    schemes: ["light"],
    axe: "node_modules/axe-core/axe.min.js",
    views: null,
    tabs: null,
    inventory: false,
    states: [],
    flows: [],
  };
  for (let index = 2; index < argv.length; index += 1) {
    const flag = argv[index];
    if (flag === "--no-tabs") {
      options.tabs = false;
      continue;
    }
    if (flag === "--tabs") {
      options.tabs = true;
      continue;
    }
    if (flag === "--inventory") {
      options.inventory = true;
      continue;
    }
    const value = argv[index + 1];
    if (value === undefined) throw new Error(`Flag ${flag} needs a value`);
    index += 1;
    if (flag === "--route") options.routes.push(value);
    else if (flag === "--base") options.base = value;
    else if (flag === "--api") options.api = value;
    else if (flag === "--login") options.login = value;
    else if (flag === "--out") options.out = value;
    else if (flag === "--click" || flag === "--click-for") {
      const selected = flag === "--click-for" ? splitRouteOption(flag, value) : { route: null, value };
      if (!selected.value.trim()) throw new Error(`${flag} needs a nonempty selector`);
      options.clicks.push({ route: selected.route, selector: selected.value.trim() });
    }
    else if (flag === "--widths") options.widths = value.split(",").map(Number);
    else if (flag === "--schemes") options.schemes = value.split(",");
    else if (flag === "--axe") options.axe = value;
    else if (flag === "--views") options.views = value.split(",").map((view) => view.trim());
    else if (flag === "--state" || flag === "--state-for") {
      const selected = flag === "--state-for" ? splitRouteOption(flag, value) : { route: null, value };
      const separator = selected.value.indexOf("=");
      const name = selected.value.slice(0, separator).trim();
      const selector = selected.value.slice(separator + 1).trim();
      if (separator <= 0 || !name || !selector) throw new Error(`${flag} needs "<name>=<css selector>", got ${value}`);
      options.states.push({ route: selected.route, name, selector });
    } else if (flag === "--flow" || flag === "--flow-for") {
      const selected = flag === "--flow-for" ? splitRouteOption(flag, value) : { route: null, value };
      const separator = selected.value.indexOf("=");
      const name = selected.value.slice(0, separator).trim();
      if (separator <= 0 || !name) throw new Error(`${flag} needs "<name>=<step1> -> <step2>", got ${value}`);
      const steps = selected.value.slice(separator + 1).split("->").map((step) => step.trim()).filter(Boolean);
      if (steps.length === 0) throw new Error(`${flag} needs at least one step after "=", got ${value}`);
      options.flows.push({ route: selected.route, name, steps });
    } else throw new Error(`Unknown flag ${flag}`);
  }
  if (options.routes.length === 0) throw new Error("Pass at least one --route");
  for (const [flag, entries] of [
    ["--state", options.states],
    ["--flow", options.flows],
    ["--click", options.clicks],
  ]) {
    for (const entry of entries) {
      if (entry.route === null && options.routes.length > 1) {
        throw new Error(`${flag} requires a single route; use ${flag}-for "<route>::..." for multiple routes`);
      }
      if (entry.route !== null && !options.routes.includes(entry.route)) {
        throw new Error(`${flag}-for route ${entry.route} does not match a --route`);
      }
    }
  }
  for (const route of options.routes) {
    if (options.clicks.filter((entry) => entry.route === null || entry.route === route).length > 1) {
      throw new Error(`Only one click selector is allowed for route ${route}`);
    }
  }
  if (options.tabs === null) options.tabs = options.inventory;
  if (!options.out) {
    options.out = path.join("docs/ui/review/artifacts", new Date().toISOString().slice(0, 10));
  }
  if (options.views === null) options.views = options.login ? ["customer"] : ["public"];
  for (const view of options.views) {
    if (!["public", ...SIGNED_IN_VIEWS].includes(view)) throw new Error(`Unknown view ${view} (use public, customer, staff)`);
    if (view !== "public" && !options.login) throw new Error(`View ${view} needs --login`);
  }
  return options;
}

export function optionsForRoute(options, route) {
  return {
    ...options,
    click: options.clicks.find((entry) => entry.route === null || entry.route === route)?.selector ?? null,
    states: options.states.filter((entry) => entry.route === null || entry.route === route),
    flows: options.flows.filter((entry) => entry.route === null || entry.route === route),
  };
}

async function loadPlaywright() {
  const localRequire = createRequire(path.join(process.cwd(), "package.json"));
  try {
    return localRequire("playwright");
  } catch {
    const npxRoot = path.join(homedir(), ".npm", "_npx");
    if (existsSync(npxRoot)) {
      for (const entry of readdirSync(npxRoot)) {
        const candidate = path.join(npxRoot, entry, "node_modules", "playwright");
        if (existsSync(candidate)) return createRequire(path.join(candidate, "package.json"))(candidate);
      }
    }
    throw new Error("playwright not found: run `npx -y playwright@1.63.0 --version` once, then retry");
  }
}

function textSlug(text) {
  return text.replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-+|-+$/g, "").toLowerCase().slice(0, 40) || "state";
}

function routeSlug(route) {
  const trimmed = route.replace(/^\/+|\/+$/g, "");
  if (trimmed === "") return "home";
  return trimmed
    .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, (uuid) => uuid.slice(-4))
    .replace(/[^a-zA-Z0-9]+/g, "-");
}

// Signs in once per email and caches the cookie state on disk, because the API allows only
// 20 logins per 15 minutes. `force` drops the cache, for when a page redirects to /login.
async function signIn(browser, apiBase, login, force = false) {
  const separator = login.indexOf(":");
  const email = login.slice(0, separator);
  const password = login.slice(separator + 1);
  const cacheFile = path.join(tmpdir(), `lean-ui-gate-session-${email.replace(/[^a-zA-Z0-9]+/g, "-")}.json`);
  if (force) rmSync(cacheFile, { force: true });
  if (existsSync(cacheFile)) return JSON.parse(readFileSync(cacheFile, "utf8"));
  const context = await browser.newContext();
  const response = await context.request.post(`${apiBase}/auth/login`, {
    data: { email, password },
  });
  if (!response.ok()) throw new Error(`Login failed: HTTP ${response.status()}`);
  const storageState = await context.storageState();
  await context.close();
  writeFileSync(cacheFile, JSON.stringify(storageState));
  return storageState;
}

// Reads or sets the account's "Show hidden pages" switch (server-side, per user).
async function productAccess(browser, options, session, enabled) {
  const context = await browser.newContext({ storageState: session.storageState });
  try {
    const url = `${options.api}${PRODUCT_ACCESS_PATH}`;
    const headers = { Origin: options.base };
    const response = enabled === undefined
      ? await context.request.get(url, { headers })
      : await context.request.put(url, { headers, data: { enabled } });
    if (response.status() === 401) return { signedOut: true };
    if (!response.ok()) throw new Error(`${enabled === undefined ? "GET" : "PUT"} ${PRODUCT_ACCESS_PATH}: HTTP ${response.status()}`);
    const payload = await response.json();
    if (enabled !== undefined) session.storageState = await context.storageState();
    return { canManage: payload.canManage === true, enabled: payload.enabled === true };
  } finally {
    await context.close();
  }
}

async function readProductAccess(browser, options, session) {
  let access = await productAccess(browser, options, session);
  if (access.signedOut) {
    session.storageState = await signIn(browser, options.api, options.login, true);
    access = await productAccess(browser, options, session);
    if (access.signedOut) throw new Error("Signed out even after a fresh login: check the --login credentials");
  }
  return access;
}

// Runs in the page. Must stay self-contained (no closures over Node scope).
function measurePage() {
  // Chromium keeps a box for content inside a closed <details>, so size alone is not enough.
  const insideClosedDetails = (element) => {
    for (let details = element.closest("details:not([open])"); details; details = details.parentElement?.closest("details:not([open])") ?? null) {
      const summary = details.querySelector(":scope > summary");
      if (!summary || !summary.contains(element)) return true;
    }
    return false;
  };
  const isVisible = (element) => {
    const style = getComputedStyle(element);
    const box = element.getBoundingClientRect();
    if (style.visibility === "hidden" || style.display === "none" || box.width <= 0 || box.height <= 0) return false;
    if (typeof element.checkVisibility === "function" && !element.checkVisibility({ visibilityProperty: true })) return false;
    return !insideClosedDetails(element);
  };
  const parseRgb = (value) => {
    const match = value.match(/rgba?\(([^)]+)\)/);
    if (!match) return null;
    const parts = match[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    return { red: parts[0], green: parts[1], blue: parts[2], alpha: parts.length > 3 ? parts[3] : 1 };
  };
  const luminance = (color) => {
    const channel = (component) => {
      const scaled = component / 255;
      return scaled <= 0.03928 ? scaled / 12.92 : ((scaled + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * channel(color.red) + 0.7152 * channel(color.green) + 0.0722 * channel(color.blue);
  };
  const backdropLuminance = (element) => {
    let ancestor = element.parentElement;
    while (ancestor) {
      const color = parseRgb(getComputedStyle(ancestor).backgroundColor);
      if (color && color.alpha >= 0.5) return luminance(color);
      ancestor = ancestor.parentElement;
    }
    return 1;
  };

  const heading = document.querySelector("main h1") ?? document.querySelector("h1");
  let introText = "";
  if (heading) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
    walker.currentNode = heading;
    let node = walker.nextNode();
    while (node) {
      if (node.tagName === "H2" || node.tagName === "FORM") break;
      if (node.tagName === "P" && isVisible(node) && node.textContent.trim().length > 0) {
        introText = node.textContent.trim().replace(/\s+/g, " ");
        break;
      }
      node = walker.nextNode();
    }
  }

  const contentRoot = document.querySelector("main") ?? document.body;
  const controls = [...contentRoot.querySelectorAll("button, a, [role='button'], input[type='submit']")]
    .filter(isVisible)
    .filter((element) => !element.closest("details:not([open]) > :not(summary), [aria-hidden='true'], [inert], [popover]:not(:popover-open)"))
    // A selected tab or the current item in a tab row shows where you are; it is not an action.
    .filter((element) => !element.matches("[role='tab'], [aria-current]:not([aria-current='false'])"));
  const filled = controls.filter((element) => {
    const color = parseRgb(getComputedStyle(element).backgroundColor);
    if (!color || color.alpha < 0.5) return false;
    const own = luminance(color);
    const behind = backdropLuminance(element);
    const contrast = (Math.max(own, behind) + 0.05) / (Math.min(own, behind) + 0.05);
    return contrast >= 3;
  });
  const foldHeight = window.innerHeight;
  const filledAboveFold = filled.filter((element) => element.getBoundingClientRect().top < foldHeight);

  const formFields = [...document.querySelectorAll("input:not([type='hidden']):not([type='submit']):not([type='button']), select, textarea")]
    .filter(isVisible);

  // Inventory only. Never open a panel or copy field values to discover states.
  const reviewControls = [];
  const parents = new Map();
  for (const el of contentRoot.querySelectorAll("details > summary, [role=tab], [aria-expanded], [aria-haspopup=dialog]")) {
    if (!isVisible(el) || el.closest("[inert], [aria-hidden=true]")) continue;
    const details = el.matches("details > summary") ? el.parentElement : null;
    const kind = details ? "details" : el.matches("[role=tab]") ? "tab"
      : el.matches("[aria-haspopup=dialog]") ? "dialog trigger" : "disclosure";
    const label = (el.getAttribute("aria-label") || el.innerText || el.title || "(unlabelled)")
      .trim().replace(/\s+/g, " ").slice(0, 80);
    const open = details ? details.open : el.getAttribute(kind === "tab" ? "aria-selected" : "aria-expanded") === "true";
    const item = { kind, label, open };
    if (details && !details.name) {
      const parent = details.parentElement;
      if (!parents.has(parent)) parents.set(parent, parents.size);
      item.group = parents.get(parent);
      item.fields = open && formFields.some((field) => details.contains(field));
    }
    reviewControls.push(item);
  }

  const interactiveControlsAboveFold = [
    ...contentRoot.querySelectorAll("button, a, [role='button'], [role='tab'], input:not([type='hidden']), select, textarea"),
  ]
    .filter(isVisible)
    .filter((element) => !element.closest("details:not([open]) > :not(summary), [aria-hidden='true'], [inert], [popover]:not(:popover-open)"))
    .filter((element) => element.getBoundingClientRect().top < foldHeight);

  const visibleSections = [...contentRoot.querySelectorAll(":scope > section, :scope > div > section")].filter(isVisible);
  const unheadedSections = visibleSections.length >= 2
    ? visibleSections.filter((section) => {
      const hasVisibleHeading = [...section.querySelectorAll("h2, h3, h4, h5, h6")].some(isVisible);
      return !hasVisibleHeading;
    }).length
    : 0;

  const visibleHeadings = [...document.querySelectorAll("h1")].filter(isVisible);

  const fieldText = (element) => {
    const labelledBy = element.getAttribute("aria-labelledby");
    const labelled = labelledBy
      ? labelledBy.split(/\s+/).map((id) => document.getElementById(id)?.textContent ?? "").join(" ")
      : "";
    const label = element.id ? document.querySelector(`label[for="${CSS.escape(element.id)}"]`) : null;
    const wrapping = element.closest("label");
    return [labelled, label?.textContent ?? "", wrapping?.textContent ?? "", element.getAttribute("aria-label") ?? "", element.getAttribute("placeholder") ?? ""]
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();
  };
  const hasInfoButton = (element) => {
    const group = element.closest(".help-field, .form-field, label, fieldset, div") ?? element.parentElement;
    return Boolean(group?.querySelector('button[aria-label^="About "]'));
  };
  const guessedValueFields = [...document.querySelectorAll("input:not([type='hidden']):not([type='submit']):not([type='button']):not([type='checkbox']):not([type='radio']), textarea")]
    .filter(isVisible)
    .flatMap((element) => {
      const text = fieldText(element);
      const conversionGuess = /\b(conversion action|conversion goal|conversion rule|resource name|urn)\b/i.test(text)
        || /customers\/\d+\/conversionActions\/|urn:lla:/i.test(element.getAttribute("placeholder") ?? "");
      const identifierGuess = /\b(ids?|urn)\b/i.test(text);
      if (!conversionGuess && !identifierGuess) return [];
      const explainedFallback = element.getAttribute("data-choice-fallback") === "copy" && hasInfoButton(element);
      if (conversionGuess && !explainedFallback) {
        return [`${text || element.tagName.toLowerCase()} asks for a conversion value that should be chosen from a list`];
      }
      if (identifierGuess && !hasInfoButton(element)) {
        return [`${text || element.tagName.toLowerCase()} asks for an ID with no choices and no info icon`];
      }
      return [];
    });

  const resultPlaceMissing = [...contentRoot.querySelectorAll("p, [role='status'], [data-action-phase='success']")]
    .filter(isVisible)
    .flatMap((element) => {
      const text = (element.textContent ?? "").replace(/\s+/g, " ").trim();
      if (!/\b(Imported|Uploaded|Pulled|Import finished|Checked \d+|Looked up \d+|returned no daily|tickets imported|CSV imported|Read \d+ rows?)\b/i.test(text)) {
        return [];
      }
      const region = element.closest("[data-result-place]");
      const regionText = region?.textContent ?? "";
      const saysWhere = /\b(this page|Contacts|Results|Product|Ad performance|acquisition funnel|Feedback|Search topics|Lifecycle email|outreach results|Beta candidates)\b/i.test(`${text} ${regionText}`);
      const hasLink = Boolean(region?.querySelector("a[href]"));
      const samePage = /\bthis page\b/i.test(regionText);
      if (region !== null && saysWhere && (hasLink || samePage)) return [];
      return [`${text.slice(0, 90)} does not say where to see the result`];
    });

  return {
    heading: heading ? heading.textContent.trim() : null,
    h1Count: visibleHeadings.length,
    h1Texts: visibleHeadings.map((element) => element.textContent.trim().slice(0, 60)),
    introText,
    introWords: introText ? introText.split(" ").length : 0,
    filledButtonsAboveFold: filledAboveFold.length,
    filledButtonLabels: filledAboveFold.map((element) => (element.textContent ?? "").trim().slice(0, 40)),
    filledButtonsTotal: filled.length,
    reviewControls,
    visibleFormFields: formFields.length,
    guessedValueFields,
    resultPlaceMissing,
    controlsAboveFold: interactiveControlsAboveFold.length,
    unheadedSections,
    horizontalScroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  };
}

async function focusIsVisible(page) {
  await page.keyboard.press("Tab");
  return page.evaluate(() => {
    const active = document.activeElement;
    if (!active || active === document.body) return { visible: false, element: null };
    const style = getComputedStyle(active);
    const outline = style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0;
    const ring = style.boxShadow && style.boxShadow !== "none";
    return {
      visible: Boolean(outline || ring),
      element: `${active.tagName.toLowerCase()} "${(active.textContent ?? "").trim().slice(0, 30)}"`,
    };
  });
}

async function clickFeedbackMs(page, selector) {
  const target = page.locator(selector).first();
  if ((await target.count()) === 0) return { measured: false, reason: `selector not found: ${selector}` };
  await page.evaluate(() => {
    window.__leanUiGateFeedback = null;
    const startObserver = () => {
      const started = performance.now();
      const observer = new MutationObserver(() => {
        if (window.__leanUiGateFeedback === null) window.__leanUiGateFeedback = performance.now() - started;
        observer.disconnect();
      });
      observer.observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true });
    };
    document.addEventListener("pointerdown", startObserver, { once: true, capture: true });
  });
  await target.click();
  await page.waitForTimeout(1000);
  const elapsed = await page.evaluate(() => window.__leanUiGateFeedback);
  return elapsed === null ? { measured: true, ms: null } : { measured: true, ms: Math.round(elapsed) };
}

async function runAxeContrast(page, axeSource) {
  await page.addScriptTag({ content: axeSource });
  return page.evaluate(async () => {
    const result = await window.axe.run(document, { runOnly: { type: "rule", values: ["color-contrast"] } });
    return result.violations.flatMap((violation) =>
      violation.nodes.map((node) => ({ target: node.target.join(" "), summary: node.failureSummary.split("\n").pop() })),
    );
  });
}

function layoutFailures(metrics, contrast, width) {
  const failures = [];
  if (metrics.h1Count !== 1) failures.push(`visible h1 count ${metrics.h1Count} (must be 1)`);
  if (metrics.filledButtonsAboveFold > LIMITS.filledButtonsAboveFold) {
    failures.push(`filled buttons above fold: ${metrics.filledButtonsAboveFold} (max ${LIMITS.filledButtonsAboveFold})`);
  }
  if (metrics.visibleFormFields > LIMITS.visibleFormFields) {
    failures.push(`visible form fields: ${metrics.visibleFormFields} (max ${LIMITS.visibleFormFields})`);
  }
  if ((metrics.guessedValueFields ?? []).length > 0) {
    failures.push(`guessed values: ${metrics.guessedValueFields.join("; ")}`);
  }
  if ((metrics.resultPlaceMissing ?? []).length > 0) {
    failures.push(`result place: ${metrics.resultPlaceMissing.join("; ")}`);
  }
  if (metrics.controlsAboveFold > LIMITS.controlsAboveFold) {
    failures.push(`controls above fold: ${metrics.controlsAboveFold} (max ${LIMITS.controlsAboveFold})`);
  }
  if (metrics.unheadedSections > 0) {
    failures.push(`unheaded sections: ${metrics.unheadedSections} (every section needs a heading)`);
  }
  if (contrast.length > LIMITS.contrastViolations) failures.push(`contrast below 4.5:1: ${contrast.length} elements`);
  if (width <= 400 && metrics.horizontalScroll) failures.push(`horizontal scroll at ${width}px`);
  return failures;
}

function evaluateChecks(snapshot, width) {
  const failures = [];
  if (snapshot.consoleErrors.length > LIMITS.consoleErrors) failures.push(`console errors: ${snapshot.consoleErrors.length}`);
  if (snapshot.failedRequests.length > LIMITS.failedRequests) failures.push(`failed requests: ${snapshot.failedRequests.length}`);
  failures.push(...layoutFailures(snapshot.metrics, snapshot.contrast, width));
  if (snapshot.metrics.introWords > LIMITS.introWords) failures.push(`intro ${snapshot.metrics.introWords} words (max ${LIMITS.introWords})`);
  if (!snapshot.focus.visible) failures.push("no visible keyboard focus on first Tab");
  if (snapshot.click?.measured && (snapshot.click.ms === null || snapshot.click.ms > LIMITS.clickFeedbackMs)) {
    failures.push(`click feedback ${snapshot.click.ms ?? "none within 1s"} ms (max ${LIMITS.clickFeedbackMs})`);
  }
  for (const state of snapshot.states) {
    for (const failure of state.failures) failures.push(`state "${state.name}": ${failure}`);
  }
  return failures;
}

async function settle(page) {
  await page.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => undefined);
  await page.waitForTimeout(400);
}

async function openRoute(browser, options, route, contextOptions, session) {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const context = await browser.newContext({
      ...contextOptions,
      ...(session ? { storageState: session.storageState } : {}),
    });
    const page = await context.newPage();
    const response = await page.goto(`${options.base}${route}`, { waitUntil: "networkidle", timeout: 60000 });
    const landedOnLogin = new URL(page.url()).pathname === "/login" && route.split("?")[0] !== "/login";
    if (!session || !landedOnLogin) return { context, page, response };
    await context.close();
    if (attempt === 0) session.storageState = await signIn(browser, options.api, options.login, true);
  }
  throw new Error(`${route} still redirects to /login after a fresh sign-in: the account cannot open this page`);
}

async function captureState(page, name, axeSource, width, screenshotPath) {
  await settle(page);
  await page.screenshot({ path: screenshotPath, fullPage: true });
  const metrics = await page.evaluate(measurePage);
  const contrast = await runAxeContrast(page, axeSource);
  return { name, screenshot: screenshotPath, metrics, contrast, failures: layoutFailures(metrics, contrast, width) };
}

async function tabIsUnavailable(tab) {
  if (await tab.isDisabled().catch(() => false)) return true;
  if ((await tab.getAttribute("aria-disabled")) === "true") return true;
  if ((await tab.getAttribute("data-locked")) === "true") return true;
  return false;
}

async function captureTabStates(page, axeSource, width, basePath) {
  const tabs = page.locator("main [role='tab']");
  const labels = [];
  const skipped = [];
  const count = await tabs.count();
  for (let index = 0; index < count; index += 1) {
    const tab = tabs.nth(index);
    if (!(await tab.isVisible()) || (await tab.getAttribute("aria-selected")) === "true") continue;
    const label = ((await tab.innerText()) ?? "").trim().replace(/\s+/g, " ");
    if (label === "" || labels.includes(label) || skipped.includes(label)) continue;
    if (await tabIsUnavailable(tab)) {
      skipped.push(label);
      continue;
    }
    labels.push(label);
  }
  const states = [];
  if (skipped.length > 0) {
    states.push({ name: "tabs", screenshot: null, failures: [], note: `skipped locked or disabled tabs: ${skipped.join("; ")}` });
  }
  for (const label of labels.slice(0, MAX_TAB_STATES)) {
    const name = `tab ${label}`;
    const target = page.locator("main [role='tab']").filter({ hasText: label }).first();
    if (!(await target.isVisible().catch(() => false)) || (await tabIsUnavailable(target))) {
      states.push({ name, screenshot: null, failures: [], note: `tab "${label}" was unavailable before it could be clicked` });
      continue;
    }
    try {
      await target.click({ timeout: CLICK_TIMEOUT_MS });
    } catch (error) {
      states.push({ name, screenshot: null, failures: [], note: `tab "${label}" was not clicked: ${error.message.split("\n")[0]}` });
      continue;
    }
    states.push(await captureState(page, name, axeSource, width, `${basePath}-tab-${textSlug(label)}.png`));
  }
  if (labels.length > MAX_TAB_STATES) {
    states.push({ name: "tabs", screenshot: null, failures: [], note: `${labels.length - MAX_TAB_STATES} more tabs not captured (limit ${MAX_TAB_STATES})` });
  }
  return states;
}

async function captureFlowStates(page, options, flow, axeSource, width, basePath) {
  const states = [];
  const flowSlug = textSlug(flow.name);
  for (let stepIndex = 0; stepIndex < flow.steps.length; stepIndex += 1) {
    const step = flow.steps[stepIndex];
    const stepName = `flow ${flow.name} step ${stepIndex + 1}`;
    if (step.startsWith("url:")) {
      const targetPath = step.slice(4).trim();
      await page.goto(`${options.base}${targetPath}`, { waitUntil: "networkidle", timeout: 60000 });
      await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
    } else {
      const target = page.locator(step).first();
      if (!(await target.isVisible().catch(() => false))) {
        states.push({ name: stepName, screenshot: null, failures: [`flow step selector not visible: ${step}`] });
        break;
      }
      try {
        await target.click({ timeout: CLICK_TIMEOUT_MS });
      } catch (error) {
        states.push({ name: stepName, screenshot: null, failures: [`flow step click failed: ${step}: ${error.message.split("\n")[0]}`] });
        break;
      }
    }
    states.push(await captureState(page, stepName, axeSource, width, `${basePath}-flow-${flowSlug}-step-${stepIndex + 1}.png`));
  }
  return states;
}

function shouldCaptureTabs(options, view, width, scheme) {
  if (!options.tabs) return false;
  if (view === "staff" && options.views.includes("customer")) return false;
  const desktopWidth = Math.max(...options.widths);
  return width === desktopWidth && scheme === options.schemes[0];
}

async function captureVariant(browser, options, route, view, width, scheme, axeSource, slug, session, captureTabs) {
  const { context, page, response } = await openRoute(browser, options, route, {
    viewport: { width, height: width <= 400 ? 812 : 900 },
    colorScheme: scheme,
    deviceScaleFactor: 1,
  }, session);
  await context.addInitScript((mode) => {
    try {
      window.localStorage.setItem("theme-mode", mode);
    } catch {
      // Storage blocked: the app falls back to its default theme.
    }
  }, scheme);
  const consoleErrors = [];
  const failedRequests = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text().slice(0, 200));
  });
  page.on("pageerror", (error) => consoleErrors.push(`pageerror: ${error.message.slice(0, 200)}`));
  page.on("requestfailed", (request) => {
    const reason = request.failure()?.errorText ?? "failed";
    if (reason.includes("ERR_ABORTED")) return;
    failedRequests.push(`${request.method()} ${request.url()} (${reason})`);
  });
  page.on("response", (pageResponse) => {
    if (pageResponse.status() >= 400) failedRequests.push(`${pageResponse.request().method()} ${pageResponse.url()} (HTTP ${pageResponse.status()})`);
  });

  // Reload so the theme init script and the listeners above cover the whole page load.
  const loaded = await page.reload({ waitUntil: "networkidle", timeout: 60000 });
  await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
  await page.waitForTimeout(500);
  const appliedTheme = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
  const basePath = path.join(options.out, `${slug}-${view}-${width}-${scheme}`);
  const screenshot = `${basePath}.png`;
  await page.screenshot({ path: screenshot, fullPage: true });
  const metrics = await page.evaluate(measurePage);
  const contrast = await runAxeContrast(page, axeSource);
  const focus = await focusIsVisible(page);
  const click = options.click ? await clickFeedbackMs(page, options.click) : { measured: false, reason: "no --click selector" };
  const finalUrl = page.url();

  const states = [];
  if (captureTabs) {
    await page.goto(`${options.base}${route}`, { waitUntil: "networkidle", timeout: 60000 });
    await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
    states.push(...await captureTabStates(page, axeSource, width, basePath));
  }
  for (const state of options.states) {
    await page.goto(`${options.base}${route}`, { waitUntil: "networkidle", timeout: 60000 });
    await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
    const target = page.locator(state.selector).first();
    if (!(await target.isVisible().catch(() => false))) {
      states.push({ name: state.name, screenshot: null, failures: [`selector not visible: ${state.selector}`] });
      continue;
    }
    try {
      await target.click({ timeout: CLICK_TIMEOUT_MS });
    } catch (error) {
      states.push({ name: state.name, screenshot: null, failures: [`selector click failed: ${state.selector}: ${error.message.split("\n")[0]}`] });
      continue;
    }
    states.push(await captureState(page, state.name, axeSource, width, `${basePath}-${textSlug(state.name)}.png`));
  }
  for (const flow of options.flows) {
    await page.goto(`${options.base}${route}`, { waitUntil: "networkidle", timeout: 60000 });
    await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
    states.push(...await captureFlowStates(page, options, flow, axeSource, width, basePath));
  }
  await context.close();

  const snapshot = {
    route, view, width, scheme, appliedTheme, status: (loaded ?? response)?.status() ?? null, finalUrl, screenshot,
    consoleErrors, failedRequests, metrics, contrast, focus, click, states,
  };
  snapshot.reviewPrompts = reviewPrompts(snapshot);
  snapshot.failures = evaluateChecks(snapshot, width);
  return snapshot;
}

// Compare only within one route, width, theme and role. These are leads for the visual
// reviewer. Semantic markup alone cannot establish scope, intent or a usable layout.
function reviewPrompts(snapshot) {
  const prompts = new Set();
  const seen = new Set();
  const required = new Map();
  for (const shot of [snapshot, ...snapshot.states]) {
    if (!shot.screenshot) continue;
    const controls = shot.metrics.reviewControls;
    const tab = controls.filter((c) => c.kind === "tab" && c.open).map((c) => c.label).join(" / ");
    const prefix = tab ? tab + " / " : "";
    const groups = new Map();
    for (const c of controls) {
      if (c.kind === "dialog trigger") {
        prompts.add(prefix + "Verify dialog and return — " + c.label);
        continue;
      }
      const title = (c.kind === "tab" ? "" : prefix) + c.kind + " " + c.label;
      const key = JSON.stringify([title, c.group]);
      required.set(key, "No open capture — " + title);
      if (c.open) seen.add(key);
      if (c.group === undefined) continue;
      if (!groups.has(c.group)) groups.set(c.group, []);
      groups.get(c.group).push(c);
    }
    for (const [id, panels] of groups) {
      if (panels.length < 2) continue;
      const labels = panels.map((c) => c.label);
      const key = JSON.stringify([tab, id, labels]);
      required.set(key, prefix + "Check combined view — " + labels.join(" + "));
      if (panels.every((c) => c.open)) seen.add(key);
      const opened = panels.filter((c) => c.open);
      if (opened.some((c) => c.fields) && opened.some((c) => !c.fields)) {
        prompts.add(prefix + "Inspect separation of reading and editing — " + path.basename(shot.screenshot));
      }
    }
  }
  for (const [key, message] of required) if (!seen.has(key)) prompts.add(message);
  return [...prompts];
}

function markdownTable(results) {
  const header = "| View | Size | Theme | HTTP | Console errors | Failed requests | H1s | Intro words | Filled buttons (fold) | Form fields | Controls (fold) | Contrast fails | Focus visible | H-scroll | Click ms | States | Automated checks only |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|";
  const rows = results.map((item) => [
    item.view, `${item.width}px`, item.appliedTheme ?? item.scheme, item.status, item.consoleErrors.length, item.failedRequests.length,
    item.metrics.h1Count, item.metrics.introWords, item.metrics.filledButtonsAboveFold, item.metrics.visibleFormFields,
    item.metrics.controlsAboveFold, item.contrast.length, item.focus.visible ? "yes" : "no", item.metrics.horizontalScroll ? "yes" : "no",
    item.click.measured ? (item.click.ms ?? "none") : "not measured",
    item.states.filter((state) => state.screenshot).length,
    item.failures.length === 0 ? "checks clear" : `FAIL: ${item.failures.join("; ")}`,
  ].join(" | "));
  return [header, ...rows.map((row) => `| ${row} |`)].join("\n");
}

async function main() {
  const options = parseArgs(process.argv);
  mkdirSync(options.out, { recursive: true });
  const axeSource = readFileSync(options.axe, "utf8");
  const { chromium } = await loadPlaywright();
  const browser = await chromium.launch();
  let anyFailure = false;
  let session = null;
  let originalAccess = null;
  const resultsByRoute = new Map(options.routes.map((route) => [route, []]));
  const skippedViews = [];
  try {
    if (options.login) {
      session = { login: options.login, storageState: await signIn(browser, options.api, options.login) };
      originalAccess = await readProductAccess(browser, options, session);
    }
    for (const view of options.views) {
      if (view === "staff" && !originalAccess.canManage) {
        skippedViews.push("staff (this account cannot turn on Show hidden pages)");
        continue;
      }
      if (view !== "public" && originalAccess.canManage) {
        await productAccess(browser, options, session, view === "staff");
      }
      for (const route of options.routes) {
        const slug = routeSlug(route);
        const routeOptions = optionsForRoute(options, route);
        for (const width of options.widths) {
          for (const scheme of options.schemes) {
            resultsByRoute.get(route).push(await captureVariant(
              browser,
              routeOptions,
              route,
              view,
              width,
              scheme,
              axeSource,
              slug,
              session,
              shouldCaptureTabs(options, view, width, scheme),
            ));
          }
        }
      }
    }
  } finally {
    if (session && originalAccess?.canManage) {
      await productAccess(browser, options, session, originalAccess.enabled).catch((error) => {
        console.error(`Could not restore Show hidden pages to ${originalAccess.enabled ? "on" : "off"}: ${error.message}`);
      });
    }
    await browser.close();
  }
  for (const [route, results] of resultsByRoute) {
    if (results.length === 0) continue;
    writeFileSync(path.join(options.out, `${routeSlug(route)}.checks.json`), `${JSON.stringify(results, null, 2)}\n`);
    if (results.some((item) => item.failures.length > 0)) anyFailure = true;
    console.log(`\n## ${route}\n\n${markdownTable(results)}\n`);
    console.log("Visual review still required. On a scoped change, review the changed routes and the states that change touched.");
    if (options.inventory) {
      console.log("Closed-panel leads for a whole-page inventory:");
      for (const item of results) {
        for (const prompt of item.reviewPrompts) {
          console.log(`- ${item.view} ${item.width}px ${item.scheme} — ${prompt}`);
        }
      }
    }
  }
  if (skippedViews.length > 0) console.log(`Skipped views: ${skippedViews.join("; ")}`);
  process.exitCode = anyFailure ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 2;
  });
}
